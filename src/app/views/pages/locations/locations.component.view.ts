import {RxView} from '../../../core/rx/rx.view';
import {LocationModel} from '../../../core/data-access/_models/location.model';

export interface LocationsComponentView extends RxView {

    onLocationCopied(location: LocationModel);

    onLocationDeleted(id: number);

}
