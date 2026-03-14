'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/context';
import { useTranslations } from '@/lib/i18n/context';

function buildSchema(errors: {
  nameRequired: string;
  phoneRequired: string;
  serviceRequired: string;
  messageRequired: string;
}) {
  return z.object({
    name: z.string().min(2, errors.nameRequired),
    phone: z.string().min(7, errors.phoneRequired),
    service: z.string().min(1, errors.serviceRequired),
    message: z.string().min(10, errors.messageRequired),
  });
}

type FormData = z.infer<ReturnType<typeof buildSchema>>;

interface FormTranslations {
  name: string;
  phone: string;
  service: string;
  message: string;
  submit: string;
  success: string;
  error: string;
  services: string[];
  placeholders: { name: string; phone: string; message: string };
  errors: {
    nameRequired: string;
    phoneRequired: string;
    serviceRequired: string;
    messageRequired: string;
  };
}

export default function ContactForm() {
  const { t } = useTranslation();
  const form = useTranslations<FormTranslations>('contact.form');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const schema = buildSchema(form?.errors ?? {
    nameRequired: 'Required',
    phoneRequired: 'Required',
    serviceRequired: 'Required',
    messageRequired: 'Required',
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none transition-all text-slate-900 placeholder:text-slate-400 bg-white';
  const errorClass = 'text-red-500 text-sm mt-1';

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
        <CheckCircle2 size={52} className="text-emerald-500" />
        <p className="text-slate-700 text-lg font-medium">{form?.success}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">{form?.name}</label>
        <input
          {...register('name')}
          type="text"
          placeholder={form?.placeholders?.name}
          className={inputClass}
        />
        {errors.name && <p className={errorClass}>{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">{form?.phone}</label>
        <input
          {...register('phone')}
          type="tel"
          placeholder={form?.placeholders?.phone}
          className={inputClass}
        />
        {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">{form?.service}</label>
        <select {...register('service')} className={inputClass}>
          <option value="">{t('contact.form.service')}</option>
          {form?.services?.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {errors.service && <p className={errorClass}>{errors.service.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">{form?.message}</label>
        <textarea
          {...register('message')}
          rows={4}
          placeholder={form?.placeholders?.message}
          className={`${inputClass} resize-none`}
        />
        {errors.message && <p className={errorClass}>{errors.message.message}</p>}
      </div>

      {status === 'error' && (
        <p className="text-red-500 text-sm">{form?.error}</p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 disabled:bg-amber-300 text-white font-semibold py-3.5 px-6 rounded-xl transition-colors"
      >
        {status === 'loading' ? (
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
        ) : (
          <>
            <Send size={18} />
            {form?.submit}
          </>
        )}
      </button>
    </form>
  );
}
