
export enum UserRole {
  Customer = 'Customer',
  JrBusinessAdmin = 'Jr Business Admin',
  BusinessAdmin = 'Business Admin',
  SuperBusinessAdmin = 'Super Business Admin',
  ITAdmin = 'IT Admin',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  hasPaid: boolean;
  active?: boolean;
}

export const MOCK_USERS: Record<string, User> = {
  [UserRole.Customer]: { id: 'cust1', name: 'John Doe', email: 'john.doe@email.com', role: UserRole.Customer, hasPaid: false, active: true },
  [UserRole.BusinessAdmin]: { id: 'admin1', name: 'Admin Powers', email: 'admin.powers@email.com', role: UserRole.BusinessAdmin, hasPaid: true, active: true },
  [UserRole.SuperBusinessAdmin]: { id: 'sadmin1', name: 'Super Admin', email: 'super.admin@email.com', role: UserRole.SuperBusinessAdmin, hasPaid: true, active: true },
  [UserRole.JrBusinessAdmin]: { id: 'jradmin1', name: 'Junior Admin', email: 'jr.admin@email.com', role: UserRole.JrBusinessAdmin, hasPaid: true, active: true },
  [UserRole.ITAdmin]: { id: 'itadmin1', name: 'IT Support', email: 'it.support@email.com', role: UserRole.ITAdmin, hasPaid: true, active: true },
};
