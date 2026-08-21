// pages/demands/DemandDetails.tsx
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

// ============================================
// 1. TYPES
// ============================================

type Geo = {
  lat: string;
  lng: string;
};

type Address = {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo;
};

type Company = {
  name: string;
  catchPhrase: string;
  bs: string;
};

type ApiUser = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
};

type User = {
  id: string;
  gender: string;
  picture: string;
  age: number;
  surname: string;
  firstName: string;
  email: string;
  phone: string;
  address: string;
  about: string;
  birthDate: string;
  company?: string;
  website?: string;
};

type FriendRequest = {
  id: string;
  userId: string;
  user: User;
  status: "pending" | "accepted" | "rejected";
  requestDate: string;
  message?: string;
};

// ============================================
// 2. COMPOSANT PRINCIPAL
// ============================================

function DemandDetails() {
  const { requestId } = useParams<{ requestId: string }>();
  const navigate = useNavigate();
  const [request, setRequest] = useState<FriendRequest | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // ============================================
  // 3. FETCH DES DONNÉES
  // ============================================

  const getOneRequest = async (): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );

      if (!response.ok) {
        throw new Error("Erreur de chargement des données");
      }

      const apiUsers: ApiUser[] = await response.json();

      const index = parseInt(requestId?.split("-")[1] || "0") - 1;

      if (index >= 0 && index < apiUsers.length) {
        const apiUser = apiUsers[index];

        // 👇 PHOTO DE PROFIL - URLs qui fonctionnent à coup sûr
        const pictureUrls = [
          `https://i.pravatar.cc/400?img=${apiUser.id}`,
          `https://i.pravatar.cc/400?u=${apiUser.email}`,
          `https://ui-avatars.com/api/?name=${apiUser.name.replace(" ", "+")}&size=400&background=random`,
        ];

        const formattedUser: User = {
          id: apiUser.id.toString(),
          gender: apiUser.id % 2 === 0 ? "male" : "female",
          picture: pictureUrls[0], // Utilise la première URL
          age: 20 + (apiUser.id % 30),
          surname: apiUser.username,
          firstName: apiUser.name.split(" ")[0] || "Jean",
          email: apiUser.email,
          phone: apiUser.phone,
          address: `${apiUser.address.street}, ${apiUser.address.suite}, ${apiUser.address.city}`,
          about: `Je travaille chez ${apiUser.company.name}. ${apiUser.company.catchPhrase}`,
          birthDate: new Date(
            Date.now() - (20 + (apiUser.id % 30)) * 365 * 24 * 60 * 60 * 1000,
          ).toISOString(),
          company: apiUser.company.name,
          website: apiUser.website,
        };

        const fakeRequest: FriendRequest = {
          id: requestId || `req-${index + 1}`,
          userId: apiUser.id.toString(),
          user: formattedUser,
          status: ["pending", "pending", "accepted", "pending", "rejected"][
            index % 5
          ] as FriendRequest["status"],
          requestDate: new Date(Date.now() - index * 86400000).toISOString(),
          message:
            index % 2 === 0
              ? `Bonjour ! Je suis ${formattedUser.firstName} et j'aimerais beaucoup échanger avec toi. Je trouve ton parcours très intéressant !`
              : `Salut, je suis nouveau sur la plateforme. Est-ce que tu accepterais de me rejoindre dans mon réseau ?`,
        };

        setRequest(fakeRequest);
      } else {
        setError("Demande non trouvée");
      }
    } catch (error) {
      console.error("Erreur :", error);
      setError("Impossible de charger cette demande");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (requestId) {
      getOneRequest();
    }
  }, [requestId]);

  // ============================================
  // 4. GESTIONNAIRES
  // ============================================

  const handleAccept = (): void => {
    if (request) {
      setRequest({ ...request, status: "accepted" });
      console.log(`✅ Demande ${requestId} acceptée`);
      setTimeout(() => navigate("/me/demandes"), 1500);
    }
  };

  const handleReject = (): void => {
    if (request) {
      setRequest({ ...request, status: "rejected" });
      console.log(`❌ Demande ${requestId} refusée`);
      setTimeout(() => navigate("/me/demandes"), 1500);
    }
  };

  // ============================================
  // 5. AFFICHAGE
  // ============================================

  if (loading) {
    return (
      <article className="p-4">
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Chargement du profil...</p>
          </div>
        </div>
      </article>
    );
  }

  if (error || !request) {
    return (
      <article className="p-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <p className="text-red-600 text-lg">
            ❌ {error || "Demande non trouvée"}
          </p>
          <Link
            to="/me/demandes"
            className="mt-4 inline-block text-blue-500 hover:underline"
          >
            ← Retour aux demandes
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="p-4 max-w-4xl mx-auto">
      {/* Bouton retour */}
      <Link
        to="/me/demandes"
        className="inline-flex items-center text-blue-500 hover:text-blue-700 transition-colors mb-6"
      >
        ← Retour aux demandes
      </Link>

      {/* CARTE DE PROFIL COMPLET */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden">
        {/* Couverture */}
        <div className="h-32 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 relative">
          <div className="absolute top-4 right-4">
            <span
              className={`text-xs px-4 py-2 rounded-full font-semibold shadow-lg ${
                request.status === "pending"
                  ? "bg-yellow-400 text-yellow-900"
                  : request.status === "accepted"
                    ? "bg-green-400 text-green-900"
                    : "bg-red-400 text-red-900"
              }`}
            >
              {request.status === "pending"
                ? "⏳ En attente"
                : request.status === "accepted"
                  ? "✅ Demande acceptée"
                  : "❌ Demande refusée"}
            </span>
          </div>
        </div>

        {/* Photo de profil - AVEC GESTION D'ERREUR */}
        <div className="relative px-6">
          <div className="absolute -top-16 left-6">
            <div className="relative">
              <img
                src={request.user.picture}
                alt={`${request.user.firstName} ${request.user.surname}`}
                className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
                onError={(e) => {
                  // Si l'image ne charge pas, utilise un avatar de secours
                  const target = e.target as HTMLImageElement;
                  target.src = `https://ui-avatars.com/api/?name=${request.user.firstName}+${request.user.surname}&size=400&background=random`;
                }}
              />
              <span className="absolute bottom-1 right-1 text-2xl">
                {request.user.gender === "male" ? "👨" : "👩"}
              </span>
            </div>
          </div>
        </div>

        {/* Infos principales */}
        <div className="pt-20 pb-6 px-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2 flex-wrap">
                {request.user.firstName} {request.user.surname}
                <span className="text-sm font-normal text-gray-500">
                  • {request.user.age} ans
                </span>
              </h1>
              <p className="text-gray-600 mt-1">📧 {request.user.email}</p>
              <p className="text-gray-600">📱 {request.user.phone}</p>
              <p className="text-sm text-gray-500 mt-1">
                📍 {request.user.address}
              </p>
              {request.user.company && (
                <p className="text-sm text-gray-500">
                  🏢 {request.user.company}
                </p>
              )}
            </div>

            {/* Boutons */}
            <div className="flex gap-2 flex-wrap">
              {request.status === "pending" && (
                <>
                  <button
                    onClick={handleAccept}
                    className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-lg transition-all transform hover:scale-105 shadow-md"
                  >
                    ✅ Accepter
                  </button>
                  <button
                    onClick={handleReject}
                    className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-2 rounded-lg transition-all transform hover:scale-105 shadow-md"
                  >
                    ❌ Refuser
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Message */}
          {request.message && (
            <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
              <p className="text-sm font-semibold text-blue-700">
                💬 Message :
              </p>
              <p className="text-gray-700 italic mt-1">"{request.message}"</p>
            </div>
          )}

          {/* Informations */}
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {/* Colonne gauche */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-700 border-b pb-2">
                📋 Informations personnelles
              </h3>

              <div className="space-y-2">
                <div className="flex justify-between bg-gray-50 p-3 rounded-lg">
                  <span className="text-sm text-gray-500">Nom complet</span>
                  <span className="text-sm font-medium">
                    {request.user.firstName} {request.user.surname}
                  </span>
                </div>
                <div className="flex justify-between bg-gray-50 p-3 rounded-lg">
                  <span className="text-sm text-gray-500">Âge</span>
                  <span className="text-sm font-medium">
                    {request.user.age} ans
                  </span>
                </div>
                <div className="flex justify-between bg-gray-50 p-3 rounded-lg">
                  <span className="text-sm text-gray-500">Genre</span>
                  <span className="text-sm font-medium">
                    {request.user.gender === "male" ? "👨 Homme" : "👩 Femme"}
                  </span>
                </div>
                {request.user.website && (
                  <div className="flex justify-between bg-gray-50 p-3 rounded-lg">
                    <span className="text-sm text-gray-500">Site web</span>
                    <span className="text-sm font-medium text-blue-500">
                      {request.user.website}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Colonne droite */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-700 border-b pb-2">
                📞 Coordonnées
              </h3>

              <div className="space-y-2">
                <div className="flex justify-between bg-gray-50 p-3 rounded-lg">
                  <span className="text-sm text-gray-500">Email</span>
                  <span className="text-sm font-medium">
                    {request.user.email}
                  </span>
                </div>
                <div className="flex justify-between bg-gray-50 p-3 rounded-lg">
                  <span className="text-sm text-gray-500">Téléphone</span>
                  <span className="text-sm font-medium">
                    {request.user.phone}
                  </span>
                </div>
                <div className="flex justify-between bg-gray-50 p-3 rounded-lg">
                  <span className="text-sm text-gray-500">Adresse</span>
                  <span className="text-sm font-medium text-right">
                    {request.user.address}
                  </span>
                </div>
                <div className="flex justify-between bg-gray-50 p-3 rounded-lg">
                  <span className="text-sm text-gray-500">Demande reçue</span>
                  <span className="text-sm font-medium">
                    {new Date(request.requestDate).toLocaleDateString("fr-FR", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* À propos */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="font-semibold text-gray-700 mb-3">📝 À propos</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700 leading-relaxed">
                {request.user.about ||
                  "Cet utilisateur n'a pas encore rédigé de présentation."}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 pt-4 border-t border-gray-200 flex flex-wrap gap-3 justify-between">
            <Link
              to={`/me/users/${request.userId}`}
              className="text-blue-500 hover:text-blue-700 text-sm font-medium"
            >
              👤 Voir le profil complet
            </Link>

            {request.status !== "pending" && (
              <button
                onClick={() => navigate("/me/demandes")}
                className="text-gray-500 hover:text-red-600 text-sm font-medium"
              >
                🗑️ Supprimer cette demande
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default DemandDetails;
