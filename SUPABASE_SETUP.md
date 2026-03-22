# Supabase Setup Guide

This guide provides step-by-step instructions on how to connect your Next.js application to a real Supabase database.

## Prerequisites

1. A Supabase account (sign up at [supabase.com](https://supabase.com/)).
2. A new Supabase project.

## Step 1: Create a Supabase Project

1. Log in to your Supabase dashboard.
2. Click on **New Project**.
3. Select your organization, provide a project name, and set a strong database password.
4. Choose the region closest to your users.
5. Click **Create new project**. It will take a few minutes for the database to be provisioned.

## Step 2: Get Your API Keys

Once your project is ready, you need to get your project URL and anon key.

1. In your Supabase project dashboard, go to **Project Settings** (the gear icon on the left sidebar).
2. Click on **API** under the Configuration section.
3. Copy the **Project URL** and the **anon** `public` key.

## Step 3: Configure Environment Variables

1. In the root of your Next.js project, create a file named `.env.local` (or update your existing `.env` file).
2. Add the following variables using the keys you copied in Step 2:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

*Note: Never commit your `.env.local` file to version control. Ensure it is added to your `.gitignore`.*

## Step 4: Install Supabase Client

Install the Supabase JavaScript client library in your project:

```bash
npm install @supabase/supabase-js
```

## Step 5: Initialize the Supabase Client

Create a utility file to initialize the Supabase client so you can use it throughout your application.

1. Create a new file at `lib/supabase.ts` (or `utils/supabase.ts`).
2. Add the following code:

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

## Step 6: Set Up Your Database Schema

You can set up your database schema using the Supabase SQL Editor.

1. Go to the **SQL Editor** in your Supabase dashboard.
2. Click **New Query**.
3. Paste the SQL schema for your application. For example, based on the `booking_edi_messages` table:

```sql
CREATE TABLE public.booking (
  "businessId" bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  "awb" text NOT NULL,
  "status" text NOT NULL,
  "createdAt" timestamp with time zone DEFAULT now()
);

CREATE TABLE public.booking_edi_messages (
  "messageId" bigserial NOT NULL,
  "bookingId" bigint NOT NULL,
  "messageType" character varying(10) NOT NULL,
  "messageContent" jsonb NOT NULL,
  "sentAt" timestamp with time zone NOT NULL DEFAULT now(),
  "status" character varying(20) NOT NULL,
  "receivedAt" timestamp with time zone NULL,
  "processedAt" timestamp with time zone NULL,
  "errorDetails" text NULL,
  CONSTRAINT booking_edi_messages_pkey PRIMARY KEY ("messageId"),
  CONSTRAINT booking_edi_messages_bookingId_fkey FOREIGN KEY ("bookingId") REFERENCES booking ("businessId")
);

-- Add your other tables (booking_eawb_events, booking_eawb_data, etc.) here
```

4. Click **Run** to execute the query and create your tables.

## Step 7: Fetch and Update Data in Your App

Now you can use the `supabase` client to interact with your database. Here is an example of how to fetch EDI messages:

```typescript
import { supabase } from '@/lib/supabase';

// Fetch messages for a specific booking
async function getEdiMessages(bookingId: number) {
  const { data, error } = await supabase
    .from('booking_edi_messages')
    .select('*')
    .eq('bookingId', bookingId)
    .order('sentAt', { ascending: false });

  if (error) {
    console.error('Error fetching messages:', error);
    return null;
  }
  
  return data;
}

// Insert a new message
async function sendEdiMessage(bookingId: number, type: string, content: any) {
  const { data, error } = await supabase
    .from('booking_edi_messages')
    .insert([
      { 
        bookingId: bookingId, 
        messageType: type, 
        messageContent: content,
        status: 'SENT'
      }
    ]);

  if (error) {
    console.error('Error inserting message:', error);
    return null;
  }
  
  return data;
}
```

## Step 8: Enable Row Level Security (RLS)

For security, you should enable Row Level Security on your tables.

1. Go to the **Authentication** > **Policies** section in your Supabase dashboard.
2. Enable RLS for your tables (e.g., `booking_edi_messages`).
3. Create policies that define who can read, insert, update, or delete data. For example, to allow authenticated users to read all messages:

```sql
CREATE POLICY "Allow authenticated read access" 
ON public.booking_edi_messages 
FOR SELECT 
TO authenticated 
USING (true);
```

## Conclusion

Your Next.js application is now connected to a real Supabase database! You can replace the mock data in your components (like `TelexMessages.tsx` and `BookingContext.tsx`) with actual data fetched from Supabase using the client you set up.
