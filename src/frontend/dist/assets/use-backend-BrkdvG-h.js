var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentResult, _currentMutation, _mutateOptions, _MutationObserver_instances, updateResult_fn, notify_fn, _a;
import { k as Subscribable, s as shallowEqualObjects, l as hashKey, m as getDefaultState, n as notifyManager, o as useQueryClient, r as reactExports, p as noop, q as shouldThrowError, j as jsxRuntimeExports, c as cn, b as useActor, t as useQuery, d as createActor } from "./index-DMQ0BQf-.js";
import { P as Primitive, c as createLucideIcon } from "./graduation-cap-nfkr07iq.js";
var MutationObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _MutationObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentMutation);
    __privateAdd(this, _mutateOptions);
    __privateSet(this, _client, client);
    this.setOptions(options);
    this.bindMethods();
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this);
    this.reset = this.reset.bind(this);
  }
  setOptions(options) {
    var _a2;
    const prevOptions = this.options;
    this.options = __privateGet(this, _client).defaultMutationOptions(options);
    if (!shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getMutationCache().notify({
        type: "observerOptionsUpdated",
        mutation: __privateGet(this, _currentMutation),
        observer: this
      });
    }
    if ((prevOptions == null ? void 0 : prevOptions.mutationKey) && this.options.mutationKey && hashKey(prevOptions.mutationKey) !== hashKey(this.options.mutationKey)) {
      this.reset();
    } else if (((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state.status) === "pending") {
      __privateGet(this, _currentMutation).setOptions(this.options);
    }
  }
  onUnsubscribe() {
    var _a2;
    if (!this.hasListeners()) {
      (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    }
  }
  onMutationUpdate(action) {
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn).call(this, action);
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  reset() {
    var _a2;
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, void 0);
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn).call(this);
  }
  mutate(variables, options) {
    var _a2;
    __privateSet(this, _mutateOptions, options);
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, __privateGet(this, _client).getMutationCache().build(__privateGet(this, _client), this.options));
    __privateGet(this, _currentMutation).addObserver(this);
    return __privateGet(this, _currentMutation).execute(variables);
  }
}, _client = new WeakMap(), _currentResult = new WeakMap(), _currentMutation = new WeakMap(), _mutateOptions = new WeakMap(), _MutationObserver_instances = new WeakSet(), updateResult_fn = function() {
  var _a2;
  const state = ((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state) ?? getDefaultState();
  __privateSet(this, _currentResult, {
    ...state,
    isPending: state.status === "pending",
    isSuccess: state.status === "success",
    isError: state.status === "error",
    isIdle: state.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, notify_fn = function(action) {
  notifyManager.batch(() => {
    var _a2, _b, _c, _d, _e, _f, _g, _h;
    if (__privateGet(this, _mutateOptions) && this.hasListeners()) {
      const variables = __privateGet(this, _currentResult).variables;
      const onMutateResult = __privateGet(this, _currentResult).context;
      const context = {
        client: __privateGet(this, _client),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((action == null ? void 0 : action.type) === "success") {
        try {
          (_b = (_a2 = __privateGet(this, _mutateOptions)).onSuccess) == null ? void 0 : _b.call(
            _a2,
            action.data,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_d = (_c = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _d.call(
            _c,
            action.data,
            null,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      } else if ((action == null ? void 0 : action.type) === "error") {
        try {
          (_f = (_e = __privateGet(this, _mutateOptions)).onError) == null ? void 0 : _f.call(
            _e,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_h = (_g = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _h.call(
            _g,
            void 0,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      }
    }
    this.listeners.forEach((listener) => {
      listener(__privateGet(this, _currentResult));
    });
  });
}, _a);
function useMutation(options, queryClient) {
  const client = useQueryClient();
  const [observer] = reactExports.useState(
    () => new MutationObserver(
      client,
      options
    )
  );
  reactExports.useEffect(() => {
    observer.setOptions(options);
  }, [observer, options]);
  const result = reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => observer.subscribe(notifyManager.batchCalls(onStoreChange)),
      [observer]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  const mutate = reactExports.useCallback(
    (variables, mutateOptions) => {
      observer.mutate(variables, mutateOptions).catch(noop);
    },
    [observer]
  );
  if (result.error && shouldThrowError(observer.options.throwOnError, [result.error])) {
    throw result.error;
  }
  return { ...result, mutate, mutateAsync: result.mutate };
}
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y"
    }
  ]
];
const BookOpen = createLucideIcon("book-open", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      key: "116196"
    }
  ],
  ["path", { d: "m9 14 2 2 4-4", key: "df797q" }]
];
const ClipboardCheck = createLucideIcon("clipboard-check", __iconNode);
function useCollegeProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["collegeProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCollegeProfile();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1e3 * 60 * 10
  });
}
function useUpdateCollegeProfile() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateCollegeProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["collegeProfile"] });
    }
  });
}
function usePrograms() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["programs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPrograms();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1e3 * 60 * 5
  });
}
function useAddProgram() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      year,
      department
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addProgram(name, year, department);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["programs"] });
    }
  });
}
function useSections(programId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["sections", programId == null ? void 0 : programId.toString()],
    queryFn: async () => {
      if (!actor || !programId) return [];
      return actor.listSections(programId);
    },
    enabled: !!actor && !isFetching && !!programId,
    staleTime: 1e3 * 60 * 5
  });
}
function useAddSection() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      programId,
      name
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addSection(programId, name);
    },
    onSuccess: (_data, vars) => {
      queryClient.invalidateQueries({
        queryKey: ["sections", vars.programId.toString()]
      });
    }
  });
}
function useCourses() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["courses"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCourses();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1e3 * 60 * 5
  });
}
function useAddCourse() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      code,
      creditHours
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addCourse(name, code, creditHours);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["courses"] });
    }
  });
}
function useStudents(programId, sectionId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["students", programId == null ? void 0 : programId.toString(), sectionId == null ? void 0 : sectionId.toString()],
    queryFn: async () => {
      if (!actor || !programId || !sectionId) return [];
      return actor.listStudents(programId, sectionId);
    },
    enabled: !!actor && !isFetching && !!programId && !!sectionId,
    staleTime: 1e3 * 60 * 5
  });
}
function useAddStudent() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      rollNumber,
      programId,
      sectionId,
      email
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addStudent(name, rollNumber, programId, sectionId, email);
    },
    onSuccess: (_data, vars) => {
      queryClient.invalidateQueries({
        queryKey: [
          "students",
          vars.programId.toString(),
          vars.sectionId.toString()
        ]
      });
    }
  });
}
function useMyProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["myProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyProfile();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1e3 * 60 * 5
  });
}
function useUpdateMyProfile() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateMyProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myProfile"] });
    }
  });
}
function useAttendanceSession(courseId, sectionId, date) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: [
      "attendanceSession",
      courseId == null ? void 0 : courseId.toString(),
      sectionId == null ? void 0 : sectionId.toString(),
      date == null ? void 0 : date.toString()
    ],
    queryFn: async () => {
      if (!actor || !courseId || !sectionId || date === null) return null;
      return actor.getAttendanceSession(courseId, sectionId, date);
    },
    enabled: !!actor && !isFetching && !!courseId && !!sectionId && date !== null
  });
}
function useCreateAttendanceSession() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      courseId,
      programId,
      sectionId,
      date,
      lectureNumber
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createAttendanceSession(
        courseId,
        programId,
        sectionId,
        date,
        lectureNumber
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["attendanceSession"] });
    }
  });
}
function useAttendanceRecords(sessionId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["attendanceRecords", sessionId == null ? void 0 : sessionId.toString()],
    queryFn: async () => {
      if (!actor || !sessionId) return [];
      return actor.getAttendanceRecords(sessionId);
    },
    enabled: !!actor && !isFetching && !!sessionId
  });
}
function useCreateOrUpdateAttendanceRecord() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      sessionId,
      studentId,
      status,
      leaveReason,
      remarks
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createOrUpdateAttendanceRecord(
        sessionId,
        studentId,
        status,
        leaveReason,
        remarks
      );
    },
    onSuccess: (_data, vars) => {
      queryClient.invalidateQueries({
        queryKey: ["attendanceRecords", vars.sessionId.toString()]
      });
    }
  });
}
function useStudentAttendanceSummary(studentId, courseId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["studentSummary", studentId == null ? void 0 : studentId.toString(), courseId == null ? void 0 : courseId.toString()],
    queryFn: async () => {
      if (!actor || !studentId || !courseId) return null;
      return actor.getStudentAttendanceSummary(studentId, courseId);
    },
    enabled: !!actor && !isFetching && !!studentId && !!courseId
  });
}
function useTimetableEntries(programId, sectionId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["timetable", programId == null ? void 0 : programId.toString(), sectionId == null ? void 0 : sectionId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTimetableEntries(programId, sectionId);
    },
    enabled: !!actor && !isFetching,
    staleTime: 1e3 * 60 * 5
  });
}
function useAddTimetableEntry() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (entry) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addTimetableEntry(entry);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["timetable"] });
    }
  });
}
const DEMO_AUDIT_LOGS = [
  {
    id: 1n,
    timestamp: BigInt(Date.now() - 1e3 * 60 * 5),
    actorPrincipal: "2vxsx-fae",
    actorName: "Dr. Arjun Sharma",
    actionType: "UpdateSettings",
    resourceType: "Profile",
    resourceId: "college-profile",
    oldValue: null,
    newValue: `{"name":"St. Xavier's Institute of Technology"}`,
    details: "Updated college profile: name, address, and logo"
  },
  {
    id: 2n,
    timestamp: BigInt(Date.now() - 1e3 * 60 * 18),
    actorPrincipal: "aaaaa-aa",
    actorName: "Prof. Meera Nair",
    actionType: "CreateSession",
    resourceType: "Attendance",
    resourceId: "session-42",
    oldValue: null,
    newValue: null,
    details: "Created attendance session for CS301 – Data Structures, Section A"
  },
  {
    id: 3n,
    timestamp: BigInt(Date.now() - 1e3 * 60 * 32),
    actorPrincipal: "2vxsx-fae",
    actorName: "Dr. Arjun Sharma",
    actionType: "AddStudent",
    resourceType: "Academic",
    resourceId: "student-87",
    oldValue: null,
    newValue: '{"name":"Riya Desai","roll":"CS2024087"}',
    details: "Added new student: Riya Desai (Roll No. CS2024087)"
  },
  {
    id: 4n,
    timestamp: BigInt(Date.now() - 1e3 * 60 * 47),
    actorPrincipal: "bkyz2-fmaaa-aaaaa-qaaaq-cai",
    actorName: "Prof. Vikram Iyer",
    actionType: "UpdateRecord",
    resourceType: "Attendance",
    resourceId: "record-18",
    oldValue: '"Present"',
    newValue: '"Late"',
    details: "Updated attendance record: status changed from Present to Late"
  },
  {
    id: 5n,
    timestamp: BigInt(Date.now() - 1e3 * 60 * 65),
    actorPrincipal: "aaaaa-aa",
    actorName: "Prof. Meera Nair",
    actionType: "AddTimetableEntry",
    resourceType: "Timetable",
    resourceId: "tt-entry-12",
    oldValue: null,
    newValue: '{"day":1,"period":3,"course":"MA201"}',
    details: "Added timetable entry: MA201 Engineering Maths, Monday Period 3"
  },
  {
    id: 6n,
    timestamp: BigInt(Date.now() - 1e3 * 60 * 90),
    actorPrincipal: "2vxsx-fae",
    actorName: "Dr. Arjun Sharma",
    actionType: "AssignLecturer",
    resourceType: "Academic",
    resourceId: "assign-ph101",
    oldValue: null,
    newValue: '{"course":"PH101","lecturer":"Vikram Iyer"}',
    details: "Assigned Prof. Vikram Iyer to subject PH101 – Physics"
  },
  {
    id: 7n,
    timestamp: BigInt(Date.now() - 1e3 * 60 * 120),
    actorPrincipal: "2vxsx-fae",
    actorName: "Dr. Arjun Sharma",
    actionType: "AddProgram",
    resourceType: "Academic",
    resourceId: "prog-btech-cs-2024",
    oldValue: null,
    newValue: '{"name":"B.Tech Computer Science 2024"}',
    details: "Created new academic program: B.Tech Computer Science 2024"
  },
  {
    id: 8n,
    timestamp: BigInt(Date.now() - 1e3 * 60 * 155),
    actorPrincipal: "bkyz2-fmaaa-aaaaa-qaaaq-cai",
    actorName: "Prof. Anjali Mehta",
    actionType: "CreateSession",
    resourceType: "Attendance",
    resourceId: "session-43",
    oldValue: null,
    newValue: null,
    details: "Created attendance session for EC202 – Electronics, Section B"
  },
  {
    id: 9n,
    timestamp: BigInt(Date.now() - 1e3 * 60 * 200),
    actorPrincipal: "2vxsx-fae",
    actorName: "Dr. Arjun Sharma",
    actionType: "AddSection",
    resourceType: "Academic",
    resourceId: "section-a-cs2024",
    oldValue: null,
    newValue: '{"name":"Section A","program":"B.Tech CS 2024"}',
    details: "Added new section: Section A under B.Tech CS 2024"
  },
  {
    id: 10n,
    timestamp: BigInt(Date.now() - 1e3 * 60 * 240),
    actorPrincipal: "bkyz2-fmaaa-aaaaa-qaaaq-cai",
    actorName: "Prof. Vikram Iyer",
    actionType: "UpdateProfile",
    resourceType: "Profile",
    resourceId: "profile-vikram",
    oldValue: null,
    newValue: '{"designation":"Associate Professor"}',
    details: "Updated lecturer profile: designation changed"
  },
  {
    id: 11n,
    timestamp: BigInt(Date.now() - 1e3 * 60 * 60 * 3),
    actorPrincipal: "2vxsx-fae",
    actorName: "Dr. Arjun Sharma",
    actionType: "AddCourse",
    resourceType: "Academic",
    resourceId: "course-cs401",
    oldValue: null,
    newValue: '{"code":"CS401","name":"Machine Learning"}',
    details: "Added new course: CS401 – Machine Learning"
  },
  {
    id: 12n,
    timestamp: BigInt(Date.now() - 1e3 * 60 * 60 * 5),
    actorPrincipal: "aaaaa-aa",
    actorName: "Prof. Meera Nair",
    actionType: "DeleteRecord",
    resourceType: "Attendance",
    resourceId: "record-7",
    oldValue: '"Absent"',
    newValue: null,
    details: "Deleted attendance record for student ID 7 in session 41"
  }
];
function useAuditLogs(filter, page, pageSize) {
  return useQuery({
    queryKey: ["auditLogs", filter, page, pageSize],
    queryFn: async () => {
      const filtered = DEMO_AUDIT_LOGS.filter((log) => {
        if (filter.fromTime !== null && log.timestamp < filter.fromTime)
          return false;
        if (filter.toTime !== null && log.timestamp > filter.toTime)
          return false;
        if (filter.actorName && !log.actorName.toLowerCase().includes(filter.actorName.toLowerCase()))
          return false;
        if (filter.actionType && log.actionType !== filter.actionType)
          return false;
        if (filter.resourceType && log.resourceType !== filter.resourceType)
          return false;
        return true;
      });
      const start = (page - 1) * pageSize;
      return filtered.slice(start, start + pageSize);
    },
    staleTime: 1e3 * 30
  });
}
function useAuditLogCount(filter) {
  return useQuery({
    queryKey: ["auditLogCount", filter],
    queryFn: async () => {
      const filtered = DEMO_AUDIT_LOGS.filter((log) => {
        if (filter.fromTime !== null && log.timestamp < filter.fromTime)
          return false;
        if (filter.toTime !== null && log.timestamp > filter.toTime)
          return false;
        if (filter.actorName && !log.actorName.toLowerCase().includes(filter.actorName.toLowerCase()))
          return false;
        if (filter.actionType && log.actionType !== filter.actionType)
          return false;
        if (filter.resourceType && log.resourceType !== filter.resourceType)
          return false;
        return true;
      });
      return filtered.length;
    },
    staleTime: 1e3 * 30
  });
}
export {
  BookOpen as B,
  ClipboardCheck as C,
  Separator as S,
  usePrograms as a,
  useCourses as b,
  useMyProfile as c,
  useSections as d,
  useAttendanceSession as e,
  useCreateAttendanceSession as f,
  useAttendanceRecords as g,
  useStudents as h,
  useCreateOrUpdateAttendanceRecord as i,
  useStudentAttendanceSummary as j,
  useUpdateMyProfile as k,
  useTimetableEntries as l,
  useAddTimetableEntry as m,
  useAddProgram as n,
  useAddSection as o,
  useAddCourse as p,
  useAddStudent as q,
  useUpdateCollegeProfile as r,
  useAuditLogs as s,
  useAuditLogCount as t,
  useCollegeProfile as u
};
