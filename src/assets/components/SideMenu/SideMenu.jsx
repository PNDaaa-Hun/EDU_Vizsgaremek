import './SideMenu.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Link } from "react-router-dom";
import { useEffect, useState, useMemo } from "react"; // Added useMemo
import api from "../api/api";

function SideMenu() {
    const [events, setEvents] = useState([]);
    const [subjectMap, setSubjectMap] = useState({});
    const [classMap, setClassMap] = useState({});
    const [role, setRole] = useState(null);
    const [teacherId, setTeacherId] = useState(null);
    const [schoolClassId, setSchoolClassId] = useState(null);

    // 1. Extract and LOG the Token Data
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            console.warn("SideMenu: No token found in localStorage");
            return;
        }

        try {
            const payload = JSON.parse(atob(token.split(".")[1]));
            console.log("SideMenu: Full Token Payload:", payload);

            // Normalize Role (check both standard and Microsoft schema keys)
            const roleValue = payload.role || payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
            setRole(roleValue);
            
            // .NET is usually PascalCase. If these logs show 'undefined', your keys are named differently!
            setTeacherId(payload.TeacherId || payload.teacherId || null);
            setSchoolClassId(payload.SchoolClassId || payload.schoolClassId || null);

        } catch (err) {
            console.error("SideMenu: Token parse error:", err);
        }
    }, []);

    // 2. Fetch Data
    useEffect(() => {
        // If we have a role but IDs are missing, log why we are stopping
        if (role === "Student" && !schoolClassId) { console.warn("SideMenu: Role is Student but schoolClassId is missing"); return; }
        if (role === "Teacher" && !teacherId) { console.warn("SideMenu: Role is Teacher but teacherId is missing"); return; }
        if (!role) return; 

        const fetchData = async () => {
            try {
                let url = "";
                if (role === "Teacher") url = `/TimeTable/teachertable?teacherId=${teacherId}`;
                else if (role === "Student") url = `/TimeTable/studenttable?schoolClassId=${schoolClassId}`;
                else if (role === "Admin") url = "/TimeTable/table";

                console.log(`SideMenu: Fetching from URL: ${url}`);

                const [scheduleRes, subjectsRes, classesRes] = await Promise.all([
                    api.get(url),
                    api.get("/SchoolData/subjects"),
                    api.get("/SchoolData/classes")
                ]);

                const extract = (data) => Array.isArray(data) ? data : data?.$values || [];

                const schedule = extract(scheduleRes.data);
                const subjects = extract(subjectsRes.data);
                const classes = extract(classesRes.data);

                console.log("SideMenu: Data Received:", { schedule, subjects, classes });

                // Maps: Support both Id and id
                setSubjectMap(Object.fromEntries(subjects.map(s => [String(s.Id || s.id), s.Name || s.name])));
                setClassMap(Object.fromEntries(classes.map(c => [String(c.Id || c.id), c.Name || c.name])));
                setEvents(schedule);

            } catch (err) {
                console.error("SideMenu: Fetch Error:", err);
            }
        };

        fetchData();
    }, [role, teacherId, schoolClassId]);

    // 3. Deduplicate (Memoized for performance)
    const uniqueEvents = useMemo(() => {
        const map = new Map();
        events.forEach(e => {
            const sId = e.SubjectId || e.subjectId;
            const cId = e.SchoolClassId || e.schoolClassId;
            const key = `${sId}-${cId}`;
            if (!map.has(key)) map.set(key, e);
        });
        return Array.from(map.values());
    }, [events]);

    return (
        <div className='conmen'>
            <h3>Csatornák</h3>
            <div className='lists'>
                <ul style={{ listStyleType: "none", paddingLeft: 0 }}>
                    {uniqueEvents.length === 0 && <li style={{color: 'gray'}}>Nincsenek csatornák</li>}
                    {uniqueEvents.map(e => {
                        const sId = String(e.SubjectId || e.subjectId);
                        const cId = String(e.SchoolClassId || e.schoolClassId);
                        const id = e.Id || e.id;
                        return (
                            <li key={id || `${sId}-${cId}`}>
                                <Link to={`/chat/${id}`}>
                                    {subjectMap[sId] ?? "Ismeretlen tárgy"}
                                    {" - "}
                                    {classMap[cId] ?? "Ismeretlen osztály"}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}

export default SideMenu;