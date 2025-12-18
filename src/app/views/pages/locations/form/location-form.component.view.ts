import {RxView} from '../../../../core/rx/rx.view';
import {LocationModel} from '../../../../core/data-access/_models/location.model';
import {DistrictModel} from '../../../../core/data-access/_models/district.model';

export interface LocationFormComponentView extends RxView {

  onDistrictsRetrieved(districts: DistrictModel[]);

  onLocationRetrieved(location: LocationModel);

  onLocationSaved(location: LocationModel);

}
