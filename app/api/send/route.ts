import { EmailTemplate } from '@/app/components/EmailTemplate';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

interface Body {
  name: string;
  email: string;
  phone: string;
}

export async function POST(
  req: Request,
) {
  const { name, email, phone } = await req.json() as Body;

  if (!name || !email || !phone) {
    return Response.json({ error: 'Missing required fields' }, { status: 400 });
  }

  try {
    const { data, error } = await resend.emails.send({
      from: "no-reply@megastorage.com.br",
      to: ['devalexsantos@gmail.com', 'contato@megastorage.com.br', 'financeiro@megastorage.com.br'],
      subject: 'Calculou espaço no site',
      react: EmailTemplate({
        name,
        email,
        phone,
      }),
    });

    if (error) {
      return Response.json({ error }, { status: 500 });
    }

    return Response.json(data);
  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
}
