import {RxCallback} from "../../rx/rx.callback";
import {DataResponse} from "../../_base/_response/data.response";
import {MaterialModel} from "../_models/material.model";
import {Subscription} from "rxjs";

export interface MaterialUseCase {

  listAll(callback: RxCallback<DataResponse<MaterialModel>>): Subscription

}
