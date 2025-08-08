import React, { useState } from 'react';

function App() {
  const [painting, setPainting] = useState('');
  const [idea, setIdea] = useState('');
  const [loading, setLoading] = useState(false);

  const generateIdea = async () => {
    if (!painting.trim()) return;
    setLoading(true);
    setIdea('');

    const prompt = `Generate a creative residential floor plan concept inspired by the painting titled "${painting}". Describe how the forms, color palette, and mood of the painting influence the spatial organization, materials, and lighting.`;

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.8,
        }),
      });

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;
      setIdea(content || 'No idea generated.');
    } catch (error) {
      console.error('Error generating idea:', error);
      setIdea('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: 'auto', padding: '2rem' }}>
      <h1>🎨 Floor Plan Generator from Painting</h1>
      <input
        type="text"
        placeholder="Enter a famous painting"
        value={painting}
        onChange={(e) => setPainting(e.target.value)}
        style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
      />
      <button onClick={generateIdea} disabled={loading} style={{ padding: '0.5rem 1rem' }}>
        {loading ? 'Generating...' : 'Generate Floor Plan Idea'}
      </button>
      <textarea
        rows="10"
        readOnly
        value={idea}
        style={{ width: '100%', marginTop: '1rem' }}
        placeholder="Your generated floor plan concept will appear here..."
      />
    </div>
  );
}

export default App;
