import {RxCallback} from "../../rx/rx.callback";
import {DataResponse} from "../../_base/_response/data.response";
import {RoleModel} from "../_models/role.model";
import {Subscription} from "rxjs";

export interface RoleUseCase {

  listAll(callback: RxCallback<DataResponse<RoleModel>>): Subscription

}
