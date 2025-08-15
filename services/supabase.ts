// @ts-nocheck - Supabase is loaded from CDN

import type { AudioFile } from '../types';

const SUPABASE_URL = 'https://efczjgmtjchthxelhndm.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVmY3pqZ210amNodGh4ZWxobmRtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUwOTg4OTksImV4cCI6MjA3MDY3NDg5OX0.26lUYC5cn2lHqdOzj-WdFuZViFkOYxw3skTADxYCem0';

if (!window.supabase) {
  throw new Error("Supabase client not loaded. Make sure the script tag is in your index.html");
}

const { createClient } = window.supabase;
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const BUCKET_NAME = 'English Audio';

export const getAudioFiles = async (): Promise<AudioFile[]> => {
  // Fetch all objects from the bucket root, then filter client-side.
  // This is more reliable than relying on the `search` parameter.
  const { data: fileObjects, error } = await supabase.storage.from(BUCKET_NAME).list('', {
    limit: 100,
    offset: 0,
    sortBy: { column: 'name', order: 'asc' },
  });

  if (error) {
    console.error('Error fetching files:', error);
    throw error;
  }

  if (!fileObjects || fileObjects.length === 0) {
    return [];
  }

  const audioFiles = fileObjects
    // Filter for actual files (folders have id: null) that end with .mp3
    .filter(file => file.id !== null && file.name.toLowerCase().endsWith('.mp3'))
    .map(file => {
        const { data: { publicUrl } } = supabase.storage.from(BUCKET_NAME).getPublicUrl(file.name);
        return {
          id: file.id,
          name: file.name,
          publicURL: publicUrl,
        };
      }
    );

  return audioFiles;
};