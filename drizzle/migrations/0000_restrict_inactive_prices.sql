DROP POLICY IF EXISTS "Anyone can read prices" ON public.prices;
CREATE POLICY "Public can read active prices, owner reads all" ON public.prices FOR SELECT TO public
USING (is_active = true OR (auth.jwt() ->> 'email') = 'olep.ps95@gmail.com');