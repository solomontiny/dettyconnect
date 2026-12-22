CREATE TABLE public.uploads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  file_name text NOT NULL,
  content_type text NOT NULL,
  data text NOT NULL,
  size integer NOT NULL CHECK (size > 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  is_published boolean NOT NULL DEFAULT false,
  event_id uuid REFERENCES public.events(id) ON DELETE SET NULL
);

GRANT SELECT, INSERT, UPDATE ON public.uploads TO authenticated;
GRANT ALL ON public.uploads TO service_role;
ALTER TABLE public.uploads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own uploads" ON public.uploads FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Visitors can view published uploads" ON public.uploads FOR SELECT TO anon, authenticated USING (is_published = true);
CREATE POLICY "Events can view uploads for their events" ON public.uploads FOR SELECT TO authenticated USING (EXISTS (SELECT 1 FROM public.events e WHERE e.id = event_id AND e.organizer_id IN (SELECT id FROM public.organizers o WHERE o.user_id = auth.uid())));
CREATE INDEX idx_uploads_user_id ON public.uploads(user_id);
CREATE INDEX idx_uploads_event_id ON public.uploads(event_id);
CREATE INDEX idx_uploads_is_published ON public.uploads(is_published);

COMMENT ON TABLE public.uploads IS 'Persistent image storage for event flyers and posters. Stores base64-encoded image data as text with metadata.';
COMMENT ON COLUMN public.uploads.data IS 'Base64-encoded image data (JPEG, PNG, WebP, GIF), max 5MB per upload';
COMMENT ON COLUMN public.uploads.is_published IS 'When true, the image is publicly accessible via the serving endpoint without authentication';
COMMENT ON COLUMN public.uploads.event_id IS 'Optional link to an event flyer; NULL for general uploads';