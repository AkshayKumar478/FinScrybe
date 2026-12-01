import { ClientSession, QueryOptions, SaveOptions, Types } from "mongoose";

import { BaseRepository } from "../../../common/base/base.repository";
import { CompanyAdmin, ICompanyAdmin } from "../model/model";
import {ICompanyAdminRepository} from './companyAdmin.repository.interface'


 class CompanyAdminRepository
  extends BaseRepository<ICompanyAdmin>
  implements ICompanyAdminRepository
{
  constructor() {
    super(CompanyAdmin);
  }

  async findByEmail(email: string): Promise<ICompanyAdmin | null> {
    return this.findOne({ email });
  }

  async findByEmailWithPassword(
    email: string
  ): Promise<ICompanyAdmin | null> {
    return this.findOne({ email }, "+password");
  }

  async findByCompanyId(
    companyId: string | Types.ObjectId
  ): Promise<ICompanyAdmin[]> {
    return this.findMany({ companyId });
  }

  async findAll(): Promise<ICompanyAdmin[]> {
    return this.findMany();
  }

  async findPrimaryByCompanyId(
    companyId: string | Types.ObjectId
  ): Promise<ICompanyAdmin | null> {
    return this.findOne({ companyId, isPrimaryAdmin: true });
  }

  async updateLastLogin(
    id: string,
    lastLogin: Date
  ): Promise<ICompanyAdmin | null> {
    return this.updateById(id, { lastLogin });
  }

  async setActiveStatus(
    id: string,
    isActive: boolean
  ): Promise<ICompanyAdmin | null> {
    return this.updateById(id, { isActive });
  }

  async resetPassword(
    id: string,
    password: string,
    session: ClientSession
  ): Promise<ICompanyAdmin | null> {
    return CompanyAdmin.findByIdAndUpdate(
      id,
      { $set: { password }, $inc: { tokenVersion: 1 } },
      { new: true, session }
    );
  }
}

export const companyAdminRepository = new CompanyAdminRepository();
