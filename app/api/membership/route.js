import { sb } from '../../../lib/supabase';

export async function POST(req) {
  try {
    const payload = await req.json();
    const client = sb();
    // Look up the form_definitions id for membership-application
    const { data: form, error: fe } = await client.from('form_definitions').select('id').eq('slug', 'membership-application').single();
    if (fe || !form) return Response.json({ error: 'form not found' }, { status: 500 });
    const { error } = await client.from('form_submissions').insert({
      form_id: form.id,
      submitter_email: payload.email,
      payload,
      status: 'received',
    });
    if (error) return Response.json({ error: error.message }, { status: 500 });
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}
