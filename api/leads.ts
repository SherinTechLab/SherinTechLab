const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function generateReferenceId(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `STL-${randomDigits}`;
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const service = typeof body.service === 'string' ? body.service.trim() : 'General Inquiry';
    const preferredSlot =
      typeof body.preferredSlot === 'string' ? body.preferredSlot.trim() : undefined;
    const companyUrl =
      typeof body.companyUrl === 'string' ? body.companyUrl.trim() : undefined;
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const type =
      body.type === 'discovery_call' || body.type === 'project_brief'
        ? body.type
        : 'project_brief';

    if (!name || name.length < 2) {
      return Response.json(
        { error: 'Please enter your name (at least 2 characters).' },
        { status: 400 },
      );
    }

    if (!email || !EMAIL_RE.test(email)) {
      return Response.json(
        { error: 'Please provide a valid work email address.' },
        { status: 400 },
      );
    }

    const referenceId = generateReferenceId();
    const createdAt = new Date().toISOString();

    console.info('Lead received:', {
      referenceId,
      type,
      name,
      email,
      service,
      preferredSlot,
      companyUrl,
      message,
      createdAt,
    });

    return Response.json(
      {
        ok: true,
        referenceId,
        createdAt,
        message:
          type === 'discovery_call'
            ? 'Discovery call request confirmed. Expect a calendar invite within one working day.'
            : 'Project brief received. We will reply with a written scope and estimate within one working day.',
      },
      { status: 201 },
    );
  } catch (err) {
    console.error('Failed to process lead:', err);
    return Response.json(
      { error: 'Unable to submit your request right now. Please try again.' },
      { status: 500 },
    );
  }
}
