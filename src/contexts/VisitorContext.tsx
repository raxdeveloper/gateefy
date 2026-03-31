import { createContext, useContext, useState, ReactNode, useCallback, useEffect } from "react";
import {
  mockVisitors,
  mockStaff,
  mockGuards,
  activityLog as initialLog,
  Visitor,
  Staff,
  Guard,
  ActivityLog,
  VisitorStatus,
} from "@/lib/mock-data";

interface VisitorContextType {
  visitors: Visitor[];
  staff: Staff[];
  guards: Guard[];
  activityLog: ActivityLog[];
  // Visitor actions
  addVisitor: (v: Omit<Visitor, "id" | "date" | "status" | "visitCount">) => Visitor;
  approveVisitor: (id: string) => void;
  rejectVisitor: (id: string) => void;
  checkInVisitor: (id: string) => void;
  checkOutVisitor: (id: string) => void;
  blacklistVisitor: (id: string) => void;
  updateVisitorStatus: (id: string, status: VisitorStatus) => void;
  // Staff actions
  addStaff: (s: Omit<Staff, "id">) => void;
  toggleStaffAttendance: (id: string) => void;
  // Guard actions
  addGuard: (g: Omit<Guard, "id" | "checkInsToday">) => void;
  toggleGuardStatus: (id: string) => void;
}

const VisitorContext = createContext<VisitorContextType | undefined>(undefined);

const SYNC_CHANNEL = "linq-vms-sync";

function getTime() {
  return new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}

function getDate() {
  return new Date().toISOString().split("T")[0];
}

const loadState = <T,>(key: string, defaultState: T): T => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultState;
  } catch (e) {
    return defaultState;
  }
};

const saveState = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export function VisitorProvider({ children }: { children: ReactNode }) {
  const [visitors, setVisitorsState] = useState<Visitor[]>(() => loadState("linq_visitors", mockVisitors));
  const [staff, setStaffState] = useState<Staff[]>(() => loadState("linq_staff", mockStaff));
  const [guards, setGuardsState] = useState<Guard[]>(() => loadState("linq_guards", mockGuards));
  const [activityLog, setActivityLogState] = useState<ActivityLog[]>(() => loadState("linq_logs", initialLog));

  const bc = new BroadcastChannel(SYNC_CHANNEL);

  // Sync wrappers to both update state, save to local storage, and broadcast
  const setVisitors = useCallback((updater: Visitor[] | ((prev: Visitor[]) => Visitor[])) => {
    setVisitorsState((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      saveState("linq_visitors", next);
      bc.postMessage({ type: "SYNC_VISITORS", payload: next });
      return next;
    });
  }, [bc]);

  const setStaff = useCallback((updater: Staff[] | ((prev: Staff[]) => Staff[])) => {
    setStaffState((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      saveState("linq_staff", next);
      bc.postMessage({ type: "SYNC_STAFF", payload: next });
      return next;
    });
  }, [bc]);

  const setGuards = useCallback((updater: Guard[] | ((prev: Guard[]) => Guard[])) => {
    setGuardsState((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      saveState("linq_guards", next);
      bc.postMessage({ type: "SYNC_GUARDS", payload: next });
      return next;
    });
  }, [bc]);

  const setActivityLog = useCallback((updater: ActivityLog[] | ((prev: ActivityLog[]) => ActivityLog[])) => {
    setActivityLogState((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      saveState("linq_logs", next);
      bc.postMessage({ type: "SYNC_LOGS", payload: next });
      return next;
    });
  }, [bc]);

  // Listen to broadcast messages from other tabs
  useEffect(() => {
    const channel = new BroadcastChannel(SYNC_CHANNEL);
    channel.onmessage = (event) => {
      const { type, payload } = event.data;
      if (type === "SYNC_VISITORS") setVisitorsState(payload);
      if (type === "SYNC_STAFF") setStaffState(payload);
      if (type === "SYNC_GUARDS") setGuardsState(payload);
      if (type === "SYNC_LOGS") setActivityLogState(payload);
    };
    return () => channel.close();
  }, []);

  const pushLog = useCallback((entry: Omit<ActivityLog, "id">) => {
    setActivityLog((prev) => [{ ...entry, id: `log-${Date.now()}` }, ...prev]);
  }, [setActivityLog]);

  const addVisitor = useCallback(
    (v: Omit<Visitor, "id" | "date" | "status" | "visitCount">): Visitor => {
      const newVisitor: Visitor = {
        ...v,
        id: `v-${Date.now()}`,
        date: getDate(),
        status: "Pending",
        visitCount: 1,
        idVerified: false,
      };
      setVisitors((prev) => [newVisitor, ...prev]);
      pushLog({
        type: "approval",
        message: `New visitor ${v.name} from ${v.company} requested access (host: ${v.host})`,
        time: getTime(),
        severity: "info",
      });
      return newVisitor;
    },
    [pushLog, setVisitors]
  );

  const approveVisitor = useCallback(
    (id: string) => {
      setVisitors((prev) =>
        prev.map((v) => (v.id === id ? { ...v, status: "Approved" as VisitorStatus } : v))
      );
      const v = visitors.find((x) => x.id === id);
      if (v) {
        pushLog({
          type: "approval",
          message: `${v.host} approved ${v.name}'s visit`,
          time: getTime(),
          severity: "info",
        });
      }
    },
    [visitors, pushLog, setVisitors]
  );

  const rejectVisitor = useCallback(
    (id: string) => {
      setVisitors((prev) =>
        prev.map((v) =>
          v.id === id ? { ...v, status: "Checked-out" as VisitorStatus } : v
        )
      );
      const v = visitors.find((x) => x.id === id);
      if (v) {
        pushLog({
          type: "alert",
          message: `${v.host} rejected ${v.name}'s visit request`,
          time: getTime(),
          severity: "warning",
        });
      }
    },
    [visitors, pushLog, setVisitors]
  );

  const checkInVisitor = useCallback(
    (id: string) => {
      const now = getTime();
      setVisitors((prev) =>
        prev.map((v) =>
          v.id === id
            ? { ...v, status: "Checked-in" as VisitorStatus, checkIn: now }
            : v
        )
      );
      const v = visitors.find((x) => x.id === id);
      if (v) {
        pushLog({
          type: "entry",
          message: `${v.name} checked in at Main Gate`,
          time: now,
          severity: "info",
        });
      }
    },
    [visitors, pushLog, setVisitors]
  );

  const checkOutVisitor = useCallback(
    (id: string) => {
      const now = getTime();
      setVisitors((prev) =>
        prev.map((v) =>
          v.id === id
            ? { ...v, status: "Checked-out" as VisitorStatus, checkOut: now }
            : v
        )
      );
      const v = visitors.find((x) => x.id === id);
      if (v) {
        pushLog({
          type: "exit",
          message: `${v.name} checked out`,
          time: now,
          severity: "info",
        });
      }
    },
    [visitors, pushLog, setVisitors]
  );

  const blacklistVisitor = useCallback(
    (id: string) => {
      setVisitors((prev) =>
        prev.map((v) => (v.id === id ? { ...v, isBlacklisted: true } : v))
      );
      const v = visitors.find((x) => x.id === id);
      if (v) {
        pushLog({
          type: "alert",
          message: `${v.name} has been blacklisted`,
          time: getTime(),
          severity: "error",
        });
      }
    },
    [visitors, pushLog, setVisitors]
  );

  const updateVisitorStatus = useCallback((id: string, status: VisitorStatus) => {
    setVisitors((prev) => prev.map((v) => (v.id === id ? { ...v, status } : v)));
  }, [setVisitors]);

  const addStaff = useCallback((s: Omit<Staff, "id">) => {
    setStaff((prev) => [{ ...s, id: `s-${Date.now()}` }, ...prev]);
  }, [setStaff]);

  const toggleStaffAttendance = useCallback((id: string) => {
    setStaff((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              attendance: s.attendance === "Present" ? "Absent" : "Present",
              checkInTime: s.attendance !== "Present" ? getTime() : undefined,
            }
          : s
      )
    );
  }, [setStaff]);

  const addGuard = useCallback((g: Omit<Guard, "id" | "checkInsToday">) => {
    setGuards((prev) => [{ ...g, id: `g-${Date.now()}`, checkInsToday: 0 }, ...prev]);
  }, [setGuards]);

  const toggleGuardStatus = useCallback((id: string) => {
    setGuards((prev) =>
      prev.map((g) =>
        g.id === id
          ? { ...g, status: g.status === "Active" ? "Inactive" : "Active" }
          : g
      )
    );
  }, [setGuards]);

  return (
    <VisitorContext.Provider
      value={{
        visitors,
        staff,
        guards,
        activityLog,
        addVisitor,
        approveVisitor,
        rejectVisitor,
        checkInVisitor,
        checkOutVisitor,
        blacklistVisitor,
        updateVisitorStatus,
        addStaff,
        toggleStaffAttendance,
        addGuard,
        toggleGuardStatus,
      }}
    >
      {children}
    </VisitorContext.Provider>
  );
}

export function useVisitors() {
  const ctx = useContext(VisitorContext);
  if (!ctx) throw new Error("useVisitors must be inside VisitorProvider");
  return ctx;
}
