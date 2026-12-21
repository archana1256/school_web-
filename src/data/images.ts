const BASE = "https://images.unsplash.com";

function photo(
  id: string,
  width = 1200,
  quality = 85
) {
  return `${BASE}/${id}?auto=format&fit=crop&w=${width}&q=${quality}`;
}
function pexels(id: number, width = 1600) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;
}

export const images = {
  // Homepage

  hero: {
    desktop: photo(
      "photo-1541339907198-e08756dedf3f",
      2400,
      90
    ),

    mobile: photo(
      "photo-1541339907198-e08756dedf3f",
      1000
    ),
  },

  brand: {
    story: photo(
      "photo-1523050854058-8df90110c9f1",
      1600
    ),

    heritage: photo(
      "photo-1498243691581-b145c3f54a5a",
      1400
    ),
  },

  // About

  about: {
    hero: photo("photo-1541339907198-e08756dedf3f", 2400),
  
    history: photo("photo-1498243691581-b145c3f54a5a", 1600),
  
    vision: photo("photo-1509062522246-3755977927d7", 1400),
  
    mission: photo("photo-1524178232363-1fb2b075b655", 1400),
  },

  // Campus

  campus: {
    hero: photo(
      "photo-1541339907198-e08756dedf3f",
      2400
    ),
  
    building: photo(
      "photo-1562774053-701939374585",
      1800
    ),
  
    library: photo(
      "photo-1507842217343-583bb7270b66",
      1600
    ),
  
    classrooms: photo(
      "photo-1509062522246-3755977927d7",
      1400
    ),
  
    auditorium: photo(
      "photo-1511578314322-379afb476865",
      1400
    ),
  
    sports: photo(
      "photo-1574629810360-7efbbe195018",
      1600
    ),
  
    gardens: photo(
      "photo-1585320806297-9794b3e4eeae",
      1600
    ),
  
    learningSpaces: photo(
      "photo-1524758631624-e2822e304c36",
      1400
    ),
  },

  // Laboratories

  labs: {
    hero: photo(
      "photo-1532094349884-543bc11b234d",
      2400
    ),
  
    robotics: photo(
      "photo-1485827404703-89b55fcc595e",
      1600
    ),
  
    science: photo(
      "photo-1532094349884-543bc11b234d",
      1600
    ),
  
    chemistry: photo(
      "photo-1532187863486-abf9dbad1b69",
      1400
    ),
  
    computer: photo(
      "photo-1516321318423-f06f85e504b3",
      1600
    ),
  
    smartClassroom: photo(
      "photo-1509062522246-3755977927d7",
      1600
    ),
  
    innovation: photo(
      "photo-1581092921461-eab62e97a780",
      1600
    ),
  
    creativeArts: photo(
      "photo-1460661419201-fd4cecdf8a8b",
      1600
    ),
  },

  // Academic Programmes

  academics: {
    hero: photo(
      "photo-1523050854058-8df90110c9f1",
      2400
    ),

    earlyYears: photo(
      "photo-1503454537195-1dcabb73ffb9"
    ),

    primary: photo(
      "photo-1503676260728-1c00da094a0b"
    ),

    middle: photo(
      "photo-1509062522246-3755977927d7"
    ),

    senior: photo(
      "photo-1523240795612-9a054b0db644"
    ),

    curriculum: photo(
      "photo-1434030216411-0b793f4b4173"
    ),
  },

  // Faculty

  faculty: {
    hero: photo("photo-1524178232363-1fb2b075b655", 2400),
  
    principal: photo("photo-1580489944761-15a19d654956", 800),
  
    vicePrincipal: photo("photo-1560250097-0b93528c311a", 800),
  
    science: photo("photo-1500648767791-00dcc994a43e", 800),
  
    mathematics:
    "https://images.pexels.com/photos/5212321/pexels-photo-5212321.jpeg?auto=compress&cs=tinysrgb&w=1000",
  
  technology:
    "https://images.pexels.com/photos/30975984/pexels-photo-30975984.jpeg?auto=compress&cs=tinysrgb&w=1000",
  
  humanities:
    "https://images.pexels.com/photos/6981004/pexels-photo-6981004.jpeg?auto=compress&cs=tinysrgb&w=1000",
  },

  // Student Life

  studentLife: {
    hero: photo(
      "photo-1529156069898-49953e39b3ac",
      2400
    ),
  
    sports: photo(
      "photo-1546519638-68e109498ffc",
      1800
    ),
  
    football: photo(
      "photo-1574629810360-7efbbe195018",
      1600
    ),
  
    music: photo(
      "photo-1511379938547-c1f69419868d",
      1600
    ),
  
    arts: photo(
      "photo-1460661419201-fd4cecdf8a8b",
      1600
    ),
  
    clubs: photo(
      "photo-1529156069898-49953e39b3ac",
      1600
    ),
  
    leadership: photo(
      "photo-1523240795612-9a054b0db644",
      1600
    ),
  
    events: photo(
      "photo-1511578314322-379afb476865",
      1600
    ),
  },

  // Houses

  houses: {
    hero: photo(
      "photo-1523050854058-8df90110c9f1",
      2400
    ),

    competitions: photo(
      "photo-1546519638-68e109498ffc"
    ),

    community: photo(
      "photo-1529156069898-49953e39b3ac"
    ),
  },

  // Admissions

  admissions: {
    hero: pexels(8422248, 2400),
  
    enquiry: pexels(5212317, 1600),
  
    campusVisit: pexels(289740, 1600),
  
    studentExperience: pexels(8617967, 1600),
  
    earlyYears: pexels(8617759, 1400),
  
    primary: pexels(8617943, 1400),
  
    middle: pexels(5212331, 1400),
  
    senior: pexels(5212326, 1400),
  },

  // Contact

  contact: {
    hero: photo(
      "photo-1562774053-701939374585",
      2400
    ),

    reception: photo(
      "photo-1497366811353-6870744d04b2"
    ),
  },

  // Gallery

gallery: {
  hero: pexels(159490, 2400),

  // School architecture
  campus: photo(
    "photo-1562774053-701939374585",
    1800
  ),

  // Library
  library: pexels(256541, 1400),

  // Science laboratory
  laboratory: pexels(2280549, 1400),

  // Modern classroom
  classroom: pexels(8617839, 1600),

  // Sports and athletics
  sports: pexels(3621104, 1800),

  // Creative arts
  arts: pexels(102127, 1400),

  // Student community
  studentLife: pexels(1438072, 1600),

  // Campus gardens — FIXED SOURCE
  gardens: photo(
    "photo-1585320806297-9794b3e4eeae",
    1800
  ),

  // Robotics
  robotics: pexels(8566473, 1400),

  // Music and performing arts
  music: pexels(164821, 1600),

  // Football
  football: pexels(274422, 1400),

  // School events
  events: pexels(2608517, 1800),

  // Computer laboratory
  computer: pexels(1181675, 1600),

  // Student leadership
  leadership: pexels(3184360, 1400),

  // Academic learning spaces — FIXED SOURCE
  learningSpaces: photo(
    "photo-1524758631624-e2822e304c36",
    1800
  ),

  // Editorial photographs
  storyMain: pexels(161154, 1400),

  storySecondary: pexels(1179229, 1000),
},
  cta: {
    background: photo(
      "photo-1541339907198-e08756dedf3f",
      2400
    ),
  },
};