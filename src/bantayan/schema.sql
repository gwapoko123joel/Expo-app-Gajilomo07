-- Bantayan Care System Schema

CREATE TABLE public.patients (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    patient_id text UNIQUE NOT NULL, -- e.g. PAT-0001
    full_name text NOT NULL,
    gender character(1) CHECK (gender IN ('M', 'F')),
    age integer,
    address text,
    condition text,
    status text CHECK (status IN ('Stable', 'Critical', 'Monitoring')),
    last_check timestamp with time zone,
    created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.vitals (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    patient_id uuid REFERENCES public.patients(id) ON DELETE CASCADE,
    blood_pressure text,
    heart_rate integer,
    temperature numeric,
    spo2 integer,
    blood_glucose integer,
    severity text CHECK (severity IN ('Critical', 'Warning', 'Normal')),
    notes text,
    recorded_at timestamp with time zone DEFAULT now(),
    recorded_by uuid REFERENCES auth.users(id)
);

CREATE TABLE public.alerts (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    patient_id uuid REFERENCES public.patients(id) ON DELETE CASCADE,
    title text NOT NULL,
    description text,
    level text CHECK (level IN ('Critical', 'Warning', 'Info')),
    is_resolved boolean DEFAULT false,
    created_at timestamp with time zone DEFAULT now(),
    resolved_at timestamp with time zone,
    resolved_by uuid REFERENCES auth.users(id)
);

CREATE TABLE public.activity_logs (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id uuid REFERENCES auth.users(id),
    action text NOT NULL,
    target_type text, -- e.g. 'Patient', 'Vital', 'Report'
    target_id uuid,
    created_at timestamp with time zone DEFAULT now()
);

-- RLS (Row Level Security) Setup
ALTER TABLE public.patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vitals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to read and insert
CREATE POLICY "Allow auth users to read patients" ON public.patients FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow auth users to read vitals" ON public.vitals FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow auth users to insert vitals" ON public.vitals FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Allow auth users to read alerts" ON public.alerts FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow auth users to update alerts" ON public.alerts FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Allow auth users to read activity_logs" ON public.activity_logs FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow auth users to insert activity_logs" ON public.activity_logs FOR INSERT TO authenticated WITH CHECK (true);
