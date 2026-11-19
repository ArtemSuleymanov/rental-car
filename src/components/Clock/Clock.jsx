import { useEffect, useState } from 'react';
import s from './Clock.module.css';

const Clock = () => {
    const [now, setNow] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className={s.clock}>
            <div className={s.time}>{now.toLocaleTimeString('uk-UA')}</div>
            <div className={s.date}>
                {now.toLocaleDateString('uk-UA', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                })}
            </div>
        </div>
    );
};

export default Clock;