
const recordCollection = {
  2548: {
    albumTitle: 'Slippery When Wet',
    artist: 'Bon Jovi',
    tracks: ['Let It Rock', 'You Give Love a Bad Name']
  },
  2468: {
    albumTitle: '1999',
    artist: 'Prince',
    tracks: ['1999', 'Little Red Corvette']
  },
  1245: {
    artist: 'Robert Palmer',
    tracks: []
  },
  5439: {
    albumTitle: 'ABBA Gold'
  }
};

function updateRecords(records, id, prop, value) {
  // If value is an empty string, delete the property
  if (value === "") {
    delete records[id][prop];
  }
  // If prop is not 'tracks' and value is not empty, update or set the property
  else if (prop !== "tracks") {
    records[id][prop] = value;
  }
  // If prop is 'tracks' and value is not empty
  else {
    // If the album does not have a 'tracks' property, create one as an empty array
    records[id].tracks = records[id].tracks || [];
    // Add the new track to the end of the array
    records[id].tracks.push(value);
  }

  // Always return the entire records object
  return records;
}

console.log(updateRecords(recordCollection, 5439, "artist", "ABBA"));
console.log(updateRecords(recordCollection, 5439, "tracks", "Dancing Queen"));
console.log(updateRecords(recordCollection, 2548, "artist", ""));



