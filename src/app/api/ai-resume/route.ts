import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    const { prompt, jobTitle, experienceYears } = await req.json();
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
        return NextResponse.json({ error: 'OpenAI API key not set' }, { status: 500 });
    }

    // Compose the system prompt for GPT
    const systemPrompt = `You are a professional resume generator. Given a user's self-description and job target, generate a JSON object for a resume with these fields: personalInfo (name, email, phone, location, summary), experience (array of {company, position, startDate, endDate, description}), education (array of {school, degree, field, startDate, endDate}), skills (array), projects (array of {title, description, link}), achievements (array of {title, description}), certificates (array of {title, issuer, date}). Use realistic, professional content. Target the resume for the job: ${jobTitle || 'Any'} with ${experienceYears || 'N/A'} years experience.`;

    const userPrompt = `User description: ${prompt}`;

    const messages = [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
    ];

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages,
            temperature: 0.7,
            max_tokens: 1200,
        }),
    });

    if (!response.ok) {
        const error = await response.text();
        return NextResponse.json({ error }, { status: 500 });
    }

    const data = await response.json();
    // Try to extract JSON from the response
    let resume = null;
    try {
        const text = data.choices[0].message.content;
        resume = JSON.parse(text.match(/\{[\s\S]*\}/)[0]);
    } catch (e) {
        return NextResponse.json({ error: 'Failed to parse resume JSON from AI response.' }, { status: 500 });
    }

    return NextResponse.json({ resume });
}