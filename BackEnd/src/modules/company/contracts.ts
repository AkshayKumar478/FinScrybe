import { Types } from "mongoose";
import { IPasswordActor } from "../../common/contracts/actorContracts";
import { IActiveActor } from "../../common/contracts/actorContracts";
import { ICompanyAdmin } from "../companyAdmin/model/model";

export interface ICompanyScopedActor extends IPasswordActor {
  companyId: Types.ObjectId;
}

export interface ICompanySummary {
  _id: Types.ObjectId;
  companyName: string;
  companyEmail: string;
  gstin: string;
}

export interface ICompanyRegistrationPayload {
  company: {
    companyName: string;
    industry: string;
    companyEmail: string;
    companyPhone: string;
    gstin: string;
  };
  companyAdmin: {
    fullName: string;
    email: string;
    password: string;
    phoneNumber: string;
  };
}

export interface ICompanyScopedActor extends IPasswordActor {
  companyId: Types.ObjectId;
}

export interface ICompanyRegistrationResult {
  company: ICompanySummary;
  companyAdmin: ICompanyAdmin;
}
