import {Subscription} from "rxjs";
import {RxCallback} from "../../rx/rx.callback";
import {DataResponse} from "../../_base/_response/data.response";
import {DistrictModel} from "../_models/district.model";

export interface DistrictUseCase {

  listAll(callback: RxCallback<DataResponse<DistrictModel>>): Subscription

}
