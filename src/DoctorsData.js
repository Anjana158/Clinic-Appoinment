const doctors = [
    {
        id:'1',
        name: 'Dr. Anil Kumar',
        special: 'Cardiologist',
        fee: 700,
        experience: 15,
        location: 'Kochi',
        about: 'MBBS, MD (Cardiology). Focus on non-invasive cardiology and lifestyle medicine.',
        image: '/Clinic-Appoinment/doctor1.jpg',
        slots:[
            '2025-12-15T10:00:00',
            '2025-12-15T11:00:00',
            '2025-12-15T15:00:00',
            '2025-12-16T09:00:00'
        ]
    },
    {
        id:'2',
        name: 'Dr. Meera Das',
        special: 'Dermatologist',
        fee: 400,
        experience: 9,
        location: 'Thiruvananthapuram',
        about: 'Dermatologist with interest in cosmetic dermatology and acne management.',
        image: '/Clinic-Appoinment/doctor2.jpg',
        slots:[
            '2025-12-15T09:30:00',
            '2025-12-15T13:00:00',
            '2025-12-17T16:00:00'
        ]
    },
    {
        id:'3',
        name: 'Dr. Ramesh Patel',
        special: 'Dermatologist',
        fee: 500,
        experience: 11,
        location: 'Kottayam',
        about: 'Dermatologist with interest in cosmetic dermatology and acne management.',
        image: '/Clinic-Appoinment/doctor3.jpg',
        slots:[
            '2025-12-16T10:00:00',
            '2025-12-16T12:00:00',
            '2025-12-18T10:00:00'
        ]
    },
    {
        id: '4',
        name: 'Dr. Sneha Nair',
        special: 'Pediatrician',
        fee: 350,
        experience: 8,
        location: 'Kozhikode',
        about: 'Child care specialist with experience in newborn and adolescent health.',
        image: '/Clinic-Appoinment/doctor4.jpg',
        slots: [
            '2025-12-15T10:30:00',
            '2025-12-16T11:00:00',
            '2025-12-17T14:30:00'
        ]
    },
    {
        id: '5',
        name: 'Dr. Joseph Thomas',
        special: 'Cardiologist',
        fee: 600,
        experience: 12,
        location: 'Thrissur',
        about: 'MBBS, MD (Cardiology). Focus on non-invasive cardiology and lifestyle medicine.',
        image: '/Clinic-Appoinment/doctor5.jpg',
        slots: [
            '2025-12-15T09:00:00',
            '2025-12-15T12:00:00',
            '2025-12-16T16:00:00'
        ]
    },
    {
        id: '6',
        name: 'Dr. Priya Menon',
        special: 'Gynecologist',
        fee: 600,
        experience: 14,
        location: 'Ernakulam',
        about: 'Specialist in women’s health, pregnancy care, and infertility treatment.',
        image: '/Clinic-Appoinment/doctor6.jpg',
        slots: [
            '2025-12-16T10:00:00',
            '2025-12-17T13:00:00',
            '2025-12-18T15:00:00'
        ]
    },
    {
        id: '7',
        name: 'Dr. Arun N S',
        special: 'Gynecologist',
        fee: 450,
        experience: 9,
        location: 'Alappuzha',
        about: 'Specialist in women’s health, pregnancy care, and infertility treatment.',
        image: '/Clinic-Appoinment/doctor7.jpg',
        slots: [
            '2025-12-15T11:30:00',
            '2025-12-16T14:00:00',
            '2025-12-17T10:00:00'
        ]
    }
];

export default doctors;