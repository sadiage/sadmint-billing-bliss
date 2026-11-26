DROP POLICY "Customers can read their profile and admins can read all" ON public.profiles;
CREATE POLICY "Customers can read their own profile"
  ON public.profiles FOR SELECT TO authenticated
  USING (user_id = auth.uid());

DROP POLICY "Users can read their own role" ON public.user_roles;
CREATE POLICY "Users can read their own role"
  ON public.user_roles FOR SELECT TO authenticated
  USING (user_id = auth.uid());

DROP POLICY "Anyone can read active WiFi packages" ON public.packages;
DROP POLICY "Admins can manage WiFi packages" ON public.packages;
CREATE POLICY "Anyone can read active WiFi packages"
  ON public.packages FOR SELECT TO anon, authenticated
  USING (is_active);
REVOKE INSERT, UPDATE, DELETE ON public.packages FROM authenticated;

DROP POLICY "Customers can read their own orders and admins can read all" ON public.billing_orders;
CREATE POLICY "Customers can read their own orders"
  ON public.billing_orders FOR SELECT TO authenticated
  USING (user_id = auth.uid());

DROP POLICY "Customers can read their own vouchers and admins can read all" ON public.vouchers;
CREATE POLICY "Customers can read their own vouchers"
  ON public.vouchers FOR SELECT TO authenticated
  USING (user_id = auth.uid());

DROP FUNCTION public.has_role(uuid, public.app_role);

CREATE INDEX billing_orders_user_id_idx ON public.billing_orders(user_id);
CREATE INDEX billing_orders_package_id_idx ON public.billing_orders(package_id);
CREATE INDEX vouchers_user_id_idx ON public.vouchers(user_id);
CREATE INDEX vouchers_package_id_idx ON public.vouchers(package_id);
CREATE INDEX router_jobs_voucher_id_idx ON public.router_jobs(voucher_id);