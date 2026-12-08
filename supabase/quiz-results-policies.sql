ALTER TABLE public."Quiz-Results" ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their own quiz results"
  ON public."Quiz-Results";
CREATE POLICY "Users can view their own quiz results"
  ON public."Quiz-Results"
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own quiz results"
  ON public."Quiz-Results";
CREATE POLICY "Users can insert their own quiz results"
  ON public."Quiz-Results"
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);
