import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://ljhmzhdgmydinkpmnkzx.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxqaG16aGRnbXlkaW5rcG1ua3p4Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4NTY2MjgwNCwiZXhwIjoyMTAxMjM4ODA0fQ.pRI1u74Zt7NNYXHN7x6tj-lVROg9bnjQ768aeFA9Jn8'
);

async function run() {
  console.log("Seeding test data...");
  const { data: c, error: cErr } = await supabase.from('committees').insert([
    { code: 'UNSC', name: 'Security Council', agenda: 'Test Agenda', level: 'Advanced' }
  ]).select('id').single();
  
  if (cErr) {
    console.error("Error inserting committee:", cErr);
  } else {
    console.log("Inserted committee", c.id);
    const { error: cntryErr } = await supabase.from('countries_portfolios').insert([
      { committee_id: c.id, country_name: 'USA', status: 'available' }
    ]);
    if (cntryErr) {
      console.error("Error inserting country:", cntryErr);
    } else {
      console.log("Inserted USA for UNSC.");
    }
  }
}

run();
