import { getDB } from './db.js';

const racoonpalace = new WebsimSocket();

export async function sendToRacooNPalace(cardData) {
  try {
    // First fetch the image and convert it to a File object
    const response = await fetch(cardData.imageUrl);
    const blob = await response.blob();
    const file = new File([blob], `${cardData.name}.png`, { type: 'image/png' });
    
    // Upload image to websim storage
    const backupImageUrl = await racoonpalace.upload(file);
    
    // Update local IndexDB record with backup URL
    if (cardData.id) {
      const db = getDB(); // Get database reference
      const transaction = db.transaction(['cards'], 'readwrite');
      const store = transaction.objectStore('cards');
      const request = store.get(cardData.id);
      
      request.onsuccess = () => {
        const record = request.result;
        if (record) {
          record.backupImageUrl = backupImageUrl;
          store.put(record);
        }
      };
    }
    
    // Create a new record in the RacooN Palace collection
    const racoonRecord = await racoonpalace.collection('racooncard').create({
      name: cardData.name,
      description: cardData.description,
      cardtype: cardData.type, 
      displaySize: cardData.height, 
      powerLevel: cardData.weight,
      imageUrl: cardData.imageUrl,
      backupImageUrl: backupImageUrl,
      collector: racoonpalace.party.client.username
    });
    
    console.log('New RacooN Palace record created:', racoonRecord);

    const allCards = await racoonpalace.collection('racooncard').getList();
    console.log('Current RacooN Palace collection:', allCards);

    // Subscribe to changes in the RacooN Palace collection
    racoonpalace.collection('racooncard').subscribe((cards) => {
      console.log('RacooN Palace collection updated:', cards);
    });

    return racoonRecord;
  } catch (error) {
    console.error('Error sending to RacooN Palace:', error);
    throw error;
  }
}