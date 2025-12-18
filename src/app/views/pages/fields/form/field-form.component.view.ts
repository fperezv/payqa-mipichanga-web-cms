import {RxView} from '../../../../core/rx/rx.view';
import {FieldModel} from '../../../../core/data-access/_models/field.model';
import {DivisionModel} from '../../../../core/data-access/_models/division.model';
import {MaterialModel} from '../../../../core/data-access/_models/material.model';
import {LocationModel} from '../../../../core/data-access/_models/location.model';

export interface FieldFormComponentView extends RxView {

    onLocationsRetrieved(locations: LocationModel[]);

    onDivisionsRetrieved(divisions: DivisionModel[]);

    onMaterialsRetrieved(materials: MaterialModel[]);

    onFieldAvailable(field: FieldModel);

    onFieldRetrieved(field: FieldModel);

    onFieldSaved(field: FieldModel);

}
