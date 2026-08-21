const USERS =[
  {
    "id": "6a84b57499037f34a42c81e4",
    "gender": "female",
    "picture": "http://placehold.it/32x32",
    "age": 31,
    "surname": "Brewer",
    "firstName": "Booth",
    "phone": "+1 (883) 531-2924",
    "address": "794 Sumpter Street, Otranto, Florida, 4323",
    "about": "qui qui officia commodo consequat irure laborum elit enim dolor et sint nisi cupidatat aute",
    "birthDate": "2026-02-17T08:48:49 -01:00"
  },
  {
    "id": "6a84b57458c7db4f82bf9ff6",
    "gender": "male",
    "picture": "http://placehold.it/32x32",
    "age": 20,
    "surname": "Cook",
    "firstName": "Hull",
    "phone": "+1 (886) 438-2067",
    "address": "789 Knight Court, Hanover, Tennessee, 7933",
    "about": "aute qui reprehenderit deserunt deserunt dolore sit aute nulla sunt ad anim id commodo id",
    "birthDate": "2014-10-11T09:05:38 -02:00"
  },
  {
    "id": "6a84b574d159f29802c79d58",
    "gender": "male",
    "picture": "http://placehold.it/32x32",
    "age": 23,
    "surname": "Kelley",
    "firstName": "Alvarado",
    "email": "alvaradokelley@hawkster.com",
    "phone": "+1 (887) 555-3525",
    "address": "769 Highland Boulevard, Blandburg, Alabama, 7196",
    "about": "sunt Lorem minim velit elit officia fugiat commodo fugiat minim velit dolore enim proident deserunt",
    "birthDate": "2018-03-17T03:37:13 -01:00"
  },
  {
    "id": "6a84b5743c4953c2674b296d",
    "gender": "male",
    "picture": "http://placehold.it/32x32",
    "age": 24,
    "surname": "Sanchez",
    "firstName": "Katherine",
    "email": "katherinesanchez@hawkster.com",
    "phone": "+1 (800) 437-2672",
    "address": "369 Brown Street, Westmoreland, Iowa, 3299",
    "about": "nostrud adipisicing dolor tempor mollit ut non pariatur quis sit enim ex sunt aute ex",
    "birthDate": "2016-12-29T12:24:42 -01:00"
  },
  {
    "id": "6a84b574a7896e31eec53d77",
    "gender": "female",
    "picture": "http://placehold.it/32x32",
    "age": 31,
    "surname": "Orr",
    "firstName": "Mann",
    "email": "mannorr@hawkster.com",
    "phone": "+1 (912) 559-3007",
    "address": "800 Williams Place, Hendersonville, Georgia, 5400",
    "about": "excepteur commodo quis nulla proident ex magna tempor do velit ipsum adipisicing cupidatat ea proident",
    "birthDate": "2016-05-05T04:20:43 -02:00"
  },
  {
    "id": "6a84b5744288b883ccbc43e0",
    "gender": "male",
    "picture": "http://placehold.it/32x32",
    "age": 24,
    "surname": "Mcconnell",
    "firstName": "Monroe",
    "email": "monroemcconnell@hawkster.com",
    "phone": "+1 (984) 570-3413",
    "address": "153 Union Street, Greenbackville, Rhode Island, 7438",
    "about": "tempor ut et et dolore irure minim duis culpa ad ex labore fugiat laboris labore",
    "birthDate": "2019-09-22T11:09:25 -02:00"
  },
  {
    "id": "6a84b574e60e1bfa092bb4e3",
    "gender": "male",
    "picture": "http://placehold.it/32x32",
    "age": 36,
    "surname": "Steele",
    "firstName": "Regina",
    "email": "reginasteele@hawkster.com",
    "phone": "+1 (948) 433-2752",
    "address": "413 Bay Avenue, Urie, Indiana, 6646",
    "about": "sint consequat sint fugiat pariatur occaecat sit ex nulla non in ea ea reprehenderit quis",
    "birthDate": "2019-02-26T08:35:35 -01:00"
  }
]

const MESSAGES = 
 [
  {
    id: "6a84a2b05bb18063b9f7d2c1",
    content: "Demande de modification de profil",
    userId: "6a84b57499037f34a42c81e4",  // ← ID d'un utilisateur existant
    date: "2024-01-15",
    status: "pending",
  },
  {
    id: "6a84a2b0d3cace4ebdd09c13",
    content: "Demande de suppression de compte",
    userId: "6a84b57458c7db4f82bf9ff6",
    date: "2024-01-16",
    status: "approved",
  },
  {
    id: "6a84a2b0a87624a4cb0568e6",
    content: "Demande de changement d'adresse email",
    userId: "6a84b574d159f29802c79d58",
    date: "2024-01-17",
    status: "pending",
  },
  {
    id: "6a84a2b0d778f453bf4f9cd9",
    content: "Demande de réinitialisation de mot de passe",
    userId: "6a84b5743c4953c2674b296d",
    date: "2024-01-18",
    status: "rejected",
  },
  {
    id: "6a84a2b02d65b6483d0c44a4",
    content: "Demande de mise à jour des informations personnelles",
    userId: "6a84b574a7896e31eec53d77",
    date: "2024-01-19",
    status: "pending",
  },
  {
    id: "6a84a2b0619ffc4c8d88caec",
    content: "Demande de changement de photo de profil",
    userId: "6a84b5744288b883ccbc43e0",
    date: "2024-01-20",
    status: "approved",
  },
  {
    id: "6a84a2b082a3a8996f59b4a3",
    content: "Demande de suppression de compte",
    userId: "6a84b574e60e1bfa092bb4e3",
    date: "2024-01-21",
    status: "pending",
  },
];
export default {USERS, MESSAGES};




