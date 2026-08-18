/**
 * @deprecated Utilize `CustomerService` em `@/modules/clientes/services/CustomerService`
 */
import { CustomerService } from '@/modules/clientes/services/CustomerService';

export const customerService = CustomerService;
export { CustomerService };
export default CustomerService;