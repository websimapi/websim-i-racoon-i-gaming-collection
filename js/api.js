export async function getPokemonDescription() {
  try {
    const response = await fetch('/api/ai_completion', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        prompt: `Generate a creative description for a unique digital collectible card themed around I_RacooN_I, a PC gamer and console collector from Melbourne, Australia. The name should be gaming-related, potentially referencing classic games, consoles, or gaming culture with a clever twist. For example:
        - "BitCrafter" (From bit manipulation and game crafting)
        - "MelbDropper" (Melbourne + frame rate/bass dropper)
        - "ConsoleKing" (Reference to console collecting)
        
        Each card should represent either:
        - A gaming achievement
        - A rare console in their collection
        - A gaming moment or memory
        - A Melbourne gaming scene reference
        - A unique gaming setup or configuration
        
        Be imaginative and create unique, personal-feeling cards. Include its type (e.g., PC Gaming, Retro Console, Achievement, Setup, etc.), display size (in inches), power level (in watts), and a brief engaging description about this gaming-related item or moment.

        interface Response {
          name: string;
          description: string;
          type: string;
          height: string; // using inches for display size
          weight: string; // using watts for power consumption
        }

        Example response (generate something completely different):
        {
          "name": "NeonRunner",
          "description": "A legendary PC build featuring custom RGB synchronization that pulses in time with game audio. The setup earned fame in Melbourne's PC modding community for its innovative audio-reactive lighting system.",
          "type": "Setup/RGB",
          "height": "32in",
          "weight": "850W"
        }`,
        data: ""
      }),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching RacooN card description:', error);
    return {
      name: 'Error',
      description: 'Failed to generate card description',
      type: 'Unknown',
      height: 'Unknown',
      weight: 'Unknown'
    };
  }
}

export async function generatePokemonImage(description) {
  try {
    const response = await fetch('/api/ai_completion', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        prompt: `Generate a unique image URL for a stylized gaming collection card based on this description: "${description}". The image should be in a modern, techy style with elements of gaming culture, RGB lighting, and Melbourne's urban aesthetic. Return a URL to an image that matches the description.

        interface Response {
          imageUrl: string;
        }

        Example response (generate something different):
        {
          "imageUrl": "https://example.com/racooncards/neonrunner.jpg"
        }`,
        data: description
      }),
    });
    const data = await response.json();
    return data.imageUrl;
  } catch (error) {
    console.error('Error generating card image:', error);
    return null;
  }
}