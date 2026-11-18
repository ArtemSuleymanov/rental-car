import { useEffect, useState } from 'react';
import axiosInstance from '../../api/axios';
import s from '../Auth/AuthPage.module.css';

const Admin = () => {
    const [bookings, setBookings] = useState([]);
    const [users, setUsers] = useState([]);
    const [cars, setCars] = useState([]);

    const load = async () => {
        const [b, u, c] = await Promise.all([
            axiosInstance.get('/admin/bookings'),
            axiosInstance.get('/admin/users'),
            axiosInstance.get('/cars', { params: { limit: 50 } }),
        ]);
        setBookings(b.data);
        setUsers(u.data);
        setCars(c.data.cars);
    };

    useEffect(() => { load(); }, []);

    const removeCar = async id => {
        if (!window.confirm('Delete this car and its bookings?')) return;
        await axiosInstance.delete(`/admin/cars/${id}`);
        load();
    };

    return (
        <div className={s.wrapper} style={{ maxWidth: 900 }}>
            <h2 className={s.title}>Admin panel</h2>

            <h3>Cars ({cars.length})</h3>
            <ul>
                {cars.map(c => (
                    <li key={c.id}>
                        {c.brand} {c.model}, {c.year} — ${c.rentalPrice}{' '}
                        <button type="button" onClick={() => removeCar(c.id)}>Delete</button>
                    </li>
                ))}
            </ul>

            <h3 style={{ marginTop: 32 }}>Bookings ({bookings.length})</h3>
            <ul>
                {bookings.map(b => (
                    <li key={b.id}>
                        {b.name} ({b.email}) — {b.brand} {b.model}, {b.date || 'no date'}
                    </li>
                ))}
            </ul>

            <h3 style={{ marginTop: 32 }}>Users ({users.length})</h3>
            <ul>
                {users.map(u => (
                    <li key={u.id}>{u.name} — {u.email} ({u.role})</li>
                ))}
            </ul>
        </div>
    );
};

export default Admin;