import { supabase } from './supabase';

export interface Job {
  id: string;
  title: string;
  description: string;
  location: string;
  type: string;
  salary_range: string;
  is_active: boolean;
  created_at?: string;
}

export interface Application {
  id?: string;
  job_id: string;
  candidate_name: string;
  candidate_email: string;
  candidate_phone: string;
  resume_url: string;
  cover_letter?: string;
  status?: string;
}

export async function getActiveJobs() {
  const { data, error } = await supabase
    .from('jobs')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data as Job[];
}

export async function getJobById(id: string) {
  const { data, error } = await supabase
    .from('jobs')
    .select('*')
    .eq('id', id)
    .single();
  
  if (error) throw error;
  return data as Job;
}

export async function submitApplication(application: Application) {
  const { data, error } = await supabase
    .from('applications')
    .insert([application])
    .select();
  
  if (error) throw error;
  return data;
}

export async function uploadResume(file: File) {
  const fileExt = file.name.split('.').pop();
  const fileName = `${Math.random()}.${fileExt}`;
  const filePath = `${fileName}`;

  const { error: uploadError } = await supabase.storage
    .from('resumes')
    .upload(filePath, file);

  if (uploadError) throw uploadError;

  const { data } = supabase.storage
    .from('resumes')
    .getPublicUrl(filePath);

  return data.publicUrl;
}
