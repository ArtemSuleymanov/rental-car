import { useEffect, useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import axiosInstance from '../../api/axios';
import s from '../Auth/AuthPage.module.css';

const schema = Yup.object({
    brand: Yup.string().required('Brand is required'),
    model: Yup.string().required('Model is required'),
    year: Yup.number().min(1950, 'Too early').max(2100, 'Too late').nullable(),
    rentalPrice: Yup.number().positive('Must be positive').required('Price is required'),
    mileage: Yup.number().min(0, 'Cannot be negative').nullable(),
});

const toList = text => text.split(',').map(x => x.trim()).filter(Boolean);

const emptyCar = {
    brand: '', model: '', year: '', img: '', rentalPrice: '', address: '', type: '',
    mileage: '', rentalCompany: '', description: '', fuelConsumption: '', engineSize: '',
    accessories: '', functionalities: '', rentalConditions: '',
};

const fields = [
    ['brand', 'Brand*'], ['model', 'Model*'], ['year', 'Year'],
    ['rentalPrice', 'Price per hour*'], ['mileage', 'Mileage, km'], ['type', 'Type (SUV, Sedan...)'],
    ['address', 'Address'], ['rentalCompany', 'Rental company'], ['fuelConsumption', 'Fuel consumption'],
    ['engineSize', 'Engine size'], ['img', 'Image path (/img/cars/name.webp)'],
];

const Admin = () => {
    const [bookings, setBookings] = useState([]);
    const [users, setUsers] = useState([]);
    const [cars, setCars] = useState([]);
    const [editing, setEditing] = useState(null);
    const [error, setError] = useState('');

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

    const startEdit = car =>
        setEditing({
            ...emptyCar,
            ...car,
            accessories: (car.accessories || []).join(', '),
            functionalities: (car.functionalities || []).join(', '),
            rentalConditions: (car.rentalConditions || []).join(', '),
        });

    const saveCar = async values => {
        setError('');
        const payload = {
            ...values,
            accessories: toList(values.accessories),
            functionalities: toList(values.functionalities),
            rentalConditions: toList(values.rentalConditions),
        };
        try {
            if (values.id) await axiosInstance.put(`/admin/cars/${values.id}`, payload);
            else await axiosInstance.post('/admin/cars', payload);
            setEditing(null);
            load();
        } catch (err) {
            setError(err.response?.data?.message || 'Could not save the car');
        }
    };

    return (
        <div className={s.wrapper} style={{ maxWidth: 900 }}>
            <h2 className={s.title}>Admin panel</h2>

            <h3>
                Cars ({cars.length}){' '}
                <button type="button" onClick={() => setEditing({ ...emptyCar })}>+ Add car</button>
            </h3>

            {editing && (
                <Formik initialValues={editing} validationSchema={schema} onSubmit={saveCar} enableReinitialize>
                    <Form className={s.form} style={{ margin: '16px 0', padding: 16, border: '1px solid #e8e8e8', borderRadius: 12 }}>
                        <strong>{editing.id ? `Edit car #${editing.id}` : 'New car'}</strong>

                        {fields.map(([name, label]) => (
                            <div key={name}>
                                <Field name={name} placeholder={label} className={s.input} />
                                <ErrorMessage name={name} component="div" className={s.error} />
                            </div>
                        ))}

                        <Field as="textarea" name="description" placeholder="Description" className={s.input} />
                        <Field name="accessories" placeholder="Accessories (comma separated)" className={s.input} />
                        <Field name="functionalities" placeholder="Functionalities (comma separated)" className={s.input} />
                        <Field name="rentalConditions" placeholder="Rental conditions (comma separated)" className={s.input} />

                        {error && <div className={s.error}>{error}</div>}

                        <div style={{ display: 'flex', gap: 12 }}>
                            <button type="submit" className={s.button}>Save</button>
                            <button type="button" onClick={() => setEditing(null)}>Cancel</button>
                        </div>
                    </Form>
                </Formik>
            )}

            <ul>
                {cars.map(c => (
                    <li key={c.id}>
                        {c.brand} {c.model}, {c.year} — ${c.rentalPrice}{' '}
                        <button type="button" onClick={() => startEdit(c)}>Edit</button>{' '}
                        <button type="button" onClick={() => removeCar(c.id)}>Delete</button>
                    </li>
                ))}
            </ul>

            <h3 style={{ marginTop: 32 }}>Bookings ({bookings.length})</h3>
            <ul>
                {bookings.map(b => (
                    <li key={b.id}>
                        {b.name} ({b.email}) — {b.brand} {b.model},{' '}
                        {b.date ? new Date(b.date).toLocaleString('uk-UA') : 'no date'}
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