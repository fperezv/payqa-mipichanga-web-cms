import {RxCallback} from "../../rx/rx.callback";
import {DataResponse} from "../../_base/_response/data.response";
import {DivisionModel} from "../_models/division.model";
import {Subscription} from "rxjs";

export interface DivisionUseCase {

  listAll(callback: RxCallback<DataResponse<DivisionModel>>): Subscription

}
