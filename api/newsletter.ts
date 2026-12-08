const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';

    if (!email || !EMAIL_RE.test(email)) {
      return Response.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 },
      );
    }

    console.info('Newsletter subscription:', {
      email,
      createdAt: new Date().toISOString(),
    });

    return Response.json(
      {
        ok: true,
        alreadySubscribed: false,
        message: 'Subscribed — your first growth & engineering teardown arrives next month.',
      },
      { status: 201 },
    );
  } catch (err) {
    console.error('Failed to process newsletter signup:', err);
    return Response.json(
      { error: 'Unable to subscribe right now. Please try again.' },
      { status: 500 },
    );
  }
}
