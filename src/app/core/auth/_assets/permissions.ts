export const permissions: Array<any> = [
    {
        id: 1,
        name: 'homeModule',
        level: 1,
        title: 'Home Page',
        roles: [1, 4]
    },
    {
        id: 2,
        name: 'administrationModule',
        level: 1,
        title: 'Administration Module',
        roles: [1, 4]
    },
    {
        id: 3,
        name: 'securityModule',
        level: 1,
        title: 'Security Module',
        roles: [1]
    },
    {
        id: 4,
        name: 'mobileApplicationModule',
        level: 1,
        title: 'Mobile Application Module',
        roles: [1]
    },
    // ADMINISTRATION MODULE
    {
        id: 5,
        name: 'locationsPage',
        level: 2,
        parentId: 2,
        title: 'Locations Page',
        roles: [1, 4]
    },
    {
        id: 6,
        name: 'fieldsPage',
        level: 2,
        parentId: 2,
        title: 'Fields Page',
        roles: [1, 4]
    },
    {
        id: 28,
        name: 'couponsPage',
        level: 2,
        parentId: 2,
        title: 'Coupons Page',
        roles: [1, 4]
    },
    {
        id: 7,
        name: 'reservesPage',
        level: 2,
        parentId: 2,
        title: 'Reserves Page',
        roles: [1, 4]
    },
    {
        id: 8,
        name: 'notificationsPage',
        level: 2,
        parentId: 2,
        title: 'Notifications Page',
        roles: [1]
    },
    // SECURITY MODULE
    {
        id: 9,
        name: 'usersPage',
        level: 2,
        parentId: 3,
        title: 'Users Page',
        roles: [1]
    },
    // MOBILE APPLICATIONS MODULE
    {
        id: 10,
        name: 'termsAndConditions',
        level: 2,
        parentId: 4,
        title: 'Terms & Conditions',
        roles: [1]
    },
    {
        id: 11,
        name: 'privacyPolitic',
        level: 2,
        parentId: 4,
        title: 'Privacy Politic',
        roles: [1]
    },
    {
        id: 12,
        name: 'cancellationPolitic',
        level: 2,
        parentId: 4,
        title: 'Cancellation Politic',
        roles: [1]
    },
    {
        id: 13,
        name: 'contact',
        level: 2,
        parentId: 4,
        title: 'Contact',
        roles: [1]
    },
    {
        id: 14,
        name: 'affiliate',
        level: 2,
        parentId: 4,
        title: 'Affiliate',
        roles: [1]
    },
    {
        id: 15,
        name: 'tutorial',
        level: 2,
        parentId: 4,
        title: 'Tutorial',
        roles: [1]
    },
    // TABS IN HOME PAGE
    {
        id: 16,
        name: 'locationsInHome',
        level: 3,
        parentId: 1,
        title: 'Locations',
        roles: [1, 4]
    },
    {
        id: 17,
        name: 'fieldsInHome',
        level: 3,
        parentId: 1,
        title: 'Fields',
        roles: [1, 4]
    },
    {
        id: 18,
        name: 'reservesInHome',
        level: 3,
        parentId: 1,
        title: 'Reserves',
        roles: [1, 4]
    },
    {
        id: 19,
        name: 'usersInHome',
        level: 3,
        parentId: 1,
        title: 'Users',
        roles: [1]
    },
    // NEW BUTTONS IN HOME PAGE
    {
        id: 20,
        name: 'newLocationInHome',
        level: 3,
        parentId: 1,
        title: 'New Location',
        roles: [1, 4]
    },
    {
        id: 21,
        name: 'newFieldInHome',
        level: 3,
        parentId: 1,
        title: 'New Field',
        roles: [1, 4]
    },
    {
        id: 22,
        name: 'newNotificationInHome',
        level: 3,
        parentId: 1,
        title: 'New Field',
        roles: [1]
    },
    // LOCATIONS PAGE
    {
        id: 23,
        name: 'newLocation',
        level: 3,
        parentId: 5,
        title: 'New Location',
        roles: [1, 4]
    },
    // FIELDS PAGE
    {
        id: 24,
        name: 'newField',
        level: 3,
        parentId: 6,
        title: 'New Field',
        roles: [1, 4]
    },
    // RESERVES PAGE
    {
        id: 25,
        name: 'newReserve',
        level: 3,
        parentId: 7,
        title: 'New Reserve',
        roles: [1, 4]
    },
    {
        id: 26,
        name: 'calendar',
        level: 3,
        parentId: 7,
        title: 'Calendar',
        roles: [1, 4]
    },
    // NOTIFICATIONS PAGE
    {
        id: 27,
        name: 'newNotification',
        level: 3,
        parentId: 8,
        title: 'New Notification',
        roles: [1]
    },
];
