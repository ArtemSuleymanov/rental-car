import { useEffect, useState } from "react";
import axiosInstance from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import s from "../Auth/AuthPage.module.css";

const formatDate = value =>
    value ? new Date(value).toLocaleString("uk-UA", { dateStyle: "long", timeStyle: "short" }) : "no date";

const Profile = () => {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        axiosInstance.get("/me/bookings").then(({ data }) => setBookings(data));
    }, []);

    return (
        <div className={s.wrapper}>
            <h2 className={s.title}>Welcome, {user.name}</h2>
            <p>Email: {user.email}</p>

            <h3 style={{ marginTop: 32 }}>My bookings</h3>
            {bookings.length === 0 ? (
                <p>No bookings yet.</p>
            ) : (
                <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 12 }}>
                    {bookings.map(b => (
                        <li
                            key={b.id}
                            style={{
                                display: "flex", gap: 16, alignItems: "center",
                                padding: 12, border: "1px solid #e8e8e8", borderRadius: 12
                            }}
                        >
                            <img src={b.img} alt="" width="96" height="64"
                                style={{ objectFit: "cover", borderRadius: 8 }} />
                            <div>
                                <strong>{b.brand} {b.model}, {b.year}</strong>
                                <div>{formatDate(b.date)}</div>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Profile;