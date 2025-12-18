export class MenuConfig {
    public defaults: any = {
        header: {
            self: {},
            items: [
                {
                    title: 'Inicio',
                    root: true,
                    alignment: 'left',
                    page: '/home',
                    permission: 'homeModule'
                },
                {
                    title: 'Administración',
                    root: true,
                    alignment: 'left',
                    permission: 'administrationModule',
                    submenu: [
                        {
                            title: 'Complejos',
                            bullet: 'dot',
                            icon: 'flaticon-suitcase',
                            page: '/locations',
                            permission: 'locationsPage'
                        },
                        {
                            title: 'Canchas',
                            bullet: 'dot',
                            icon: 'flaticon2-grids',
                            page: '/fields',
                            permission: 'fieldsPage'
                        },
                        {
                            title: 'Cupones',
                            bullet: 'dot',
                            icon: 'flaticon2-tag',
                            page: '/coupons',
                            permission: 'couponsPage'
                        },
                        {
                            title: 'Reservas',
                            bullet: 'dot',
                            icon: 'flaticon2-time',
                            page: '/reserves',
                            permission: 'reservesPage'
                        },
                        {
                            title: 'Notificaciones',
                            bullet: 'dot',
                            icon: 'flaticon2-notification',
                            page: '/notifications',
                            permission: 'notificationsPage'
                        },
                    ]
                },
                {
                    title: 'Seguridad',
                    root: true,
                    alignment: 'left',
                    permission: 'securityModule',
                    submenu: [
                        {
                            title: 'Usuarios',
                            bullet: 'dot',
                            icon: 'flaticon-user',
                            page: '/users',
                            permission: 'usersPage'
                        }
                    ]
                },
                {
                    title: 'Aplicación móvil',
                    root: true,
                    alignment: 'left',
                    permission: 'mobileApplicationModule',
                    submenu: [
                        {
                            title: 'Términos y Condiciones',
                            bullet: 'dot',
                            icon: 'flaticon2-list-2',
                            page: 'information/terms',
                            permission: 'termsAndConditions'
                        },
                        {
                            title: 'Política de Privacidad',
                            bullet: 'dot',
                            icon: 'flaticon2-list-2',
                            page: '/information/polit',
                            permission: 'privacyPolitic'
                        },
                        {
                            title: 'Política de Cancelaciones',
                            bullet: 'dot',
                            icon: 'flaticon-cancel',
                            page: '/information/cancl',
                            permission: 'cancellationPolitic'
                        },
                        {
                            title: 'Contacto',
                            bullet: 'dot',
                            icon: 'flaticon-list',
                            page: '/information/contc',
                            permission: 'contact'
                        },
                        {
                            title: 'Afiliar',
                            bullet: 'dot',
                            icon: 'flaticon-plus',
                            page: '/information/afili',
                            permission: 'affiliate'
                        },
                        {
                            title: 'Tutorial',
                            bullet: 'dot',
                            icon: 'flaticon2-right-arrow',
                            page: '/tutorial',
                            permission: 'tutorial'
                        }
                    ]
                },
            ]
        },
        aside: {
            self: {},
            items: [
                {
                    title: 'Inicio',
                    root: true,
                    icon: 'flaticon-home',
                    page: '/home',
                    bullet: 'dot',
                    permission: 'homeModule'
                },
                {
                    section: 'Administración',
                    permission: 'administrationModule'
                },
                {
                    title: 'Complejos',
                    root: true,
                    bullet: 'dot',
                    icon: 'flaticon-suitcase',
                    page: '/locations',
                    permission: 'locationsPage'
                },
                {
                    title: 'Canchas',
                    root: true,
                    bullet: 'dot',
                    icon: 'flaticon2-grids',
                    page: '/fields',
                    permission: 'fieldsPage'
                },
                {
                    title: 'Cupones',
                    bullet: 'dot',
                    icon: 'flaticon2-tag',
                    page: '/coupons',
                    permission: 'couponsPage'
                },
                {
                    title: 'Reservas',
                    root: true,
                    bullet: 'dot',
                    icon: 'flaticon2-time',
                    page: '/reserves',
                    permission: 'reservesPage'
                },
                {
                    title: 'Notificaciones',
                    root: true,
                    bullet: 'dot',
                    icon: 'flaticon2-notification',
                    page: '/notifications',
                    permission: 'notificationsPage'
                },
                {
                    section: 'Seguridad',
                    permission: 'securityModule'
                },
                {
                    title: 'Usuarios',
                    bullet: 'dot',
                    icon: 'flaticon-user',
                    root: true,
                    page: '/users',
                    permission: 'usersPage'
                },
                {
                    section: 'Aplicación Móvil',
                    permission: 'mobileApplicationModule'
                },
                {
                    title: 'Términos y Condiciones',
                    bullet: 'dot',
                    icon: 'flaticon2-list-2',
                    root: true,
                    page: '/information/terms',
                    permission: 'termsAndConditions'
                },
                {
                    title: 'Política de Privacidad',
                    root: true,
                    bullet: 'dot',
                    icon: 'flaticon2-list-2',
                    page: '/information/polit',
                    permission: 'privacyPolitic'
                },
                {
                    title: 'Política de Cancelaciones',
                    root: true,
                    bullet: 'dot',
                    icon: 'flaticon-cancel',
                    page: '/information/cancl',
                    permission: 'cancellationPolitic'
                },
                {
                    title: 'Contacto',
                    root: true,
                    bullet: 'dot',
                    icon: 'flaticon-list',
                    page: '/information/contc',
                    permission: 'contact'
                },
                {
                    title: 'Afiliar',
                    root: true,
                    bullet: 'dot',
                    icon: 'flaticon-plus',
                    page: '/information/afili',
                    permission: 'affiliate'
                },
                {
                    title: 'Tutorial',
                    root: true,
                    bullet: 'dot',
                    icon: 'flaticon2-right-arrow',
                    page: '/tutorial',
                    permission: 'tutorial'
                }
            ]
        },
    };

    public get configs(): any {
        return this.defaults;
    }

}
