export class PageConfig {
  public defaults: any = {
    home: {
      page: {
        title: 'Inicio',
        desc: ''
      },
    },
    locations: {
      page: {
        title: 'Complejos',
        desc: ''
      },
    },
    fields: {
      page: {
        title: 'Canchas',
        desc: ''
      }
    },
    reserves: {
      page: {
        title: 'Reservas',
        desc: ''
      }
    },
  };

  public get configs(): any {
    return this.defaults;
  }
}
