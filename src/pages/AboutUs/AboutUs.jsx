import s from './AboutUs.module.css';

const features = [
    {
        id: 1,
        title: 'Quick booking',
        description: 'Book your car in just a few clicks and get on the road in no time.',
        icon: '🚗',
    },

    {
        id: 2,
        title: 'Flexible rental',
        description: 'Choose from a wide range of vehicles and customize your rental experience.',
        icon: '🚙',
    },
    {
        id: 3,
        title: '24/7 support',
        description: 'Our friendly support team is available around the clock to assist you.',
        icon: '📞',
    },
    {
        id: 4,
        title: 'Affordable prices',
        description: 'Enjoy competitive rates and special offers for your car rental needs.',
        icon: '💰',
    }
];

const AboutPage = () => {
    return (
        <div className={s.wrapper}>
            <h1 className={s.title}>About Us</h1>
            <p className={s.description}>
                Welcome to our car rental service! We are dedicated to providing you with a seamless and enjoyable experience when it comes to renting a vehicle. Our mission is to make your journey convenient, comfortable, and memorable.
            </p>
            <h2 className={s.subtitle}>Our Features</h2>
            <div className={s.features}>
                {features.map(item => (
                    <div key={item.id} className={s.feature}>
                        <span className={s.featureIcon}>{item.icon}</span>
                        <h3 className={s.featureTitle}>{item.title}</h3>
                        <p className={s.featureDescription}>{item.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AboutPage;