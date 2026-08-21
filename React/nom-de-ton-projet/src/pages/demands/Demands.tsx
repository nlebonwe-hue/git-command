import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// ============================================
// 1. TYPES (comme dans ton Users.tsx)
// ============================================

type User = {
  id: string;
  gender: string;
  picture: string;
  age: number;
  surname: string;
  firstName: string;
  email?: string;
  phone: string;
  address: string;
  about: string;
  birthDate: string;
};

type FriendRequest = {
  id: string;
  userId: string;
  user: User;
  status: "pending" | "accepted" | "rejected";
  requestDate: string;
  message?: string;
};

type FilterType = "all" | "pending" | "accepted" | "rejected";

// ============================================
// 2. COMPOSANT PRINCIPAL
// ============================================

function FriendRequests() {
  // États
  const [requests, setRequests] = useState<FriendRequest[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [filter, setFilter] = useState<FilterType>("all");

  // ============================================
  // 3. FETCH DES DONNÉES (comme dans Users)
  // ============================================

  const getRequests = async (): Promise<void> => {
    setLoading(true);
    try {
      // Simulation d'appel API (remplace par ton endpoint réel)
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      const users = await response.json();

      // Construction des demandes fictives à partir des users
      const fakeRequests: FriendRequest[] = users
        .slice(0, 8)
        .map((user: any, index: number) => ({
          id: `req-${index}`,
          userId: user.id.toString(),
          user: {
            id: user.id.toString(),
            gender: index % 2 === 0 ? "male" : "female",
            picture: `https://i.pravatar.cc/150?img=${index + 10}`,
            age: 20 + index,
            surname: user.username || "Dupont",
            firstName: user.name?.split(" ")[0] || "Jean",
            email: user.email,
            phone: user.phone,
            address: user.address?.city || "Paris",
            about: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
            birthDate: "1990-01-01",
          },
          status: ["pending", "pending", "accepted", "pending", "rejected"][
            index % 5
          ] as FriendRequest["status"],
          requestDate: new Date(Date.now() - index * 86400000).toISOString(),
          message:
            index % 2 === 0
              ? "Salut, je voulais te demander si on pouvait se connecter !"
              : undefined,
        }));

      setRequests(fakeRequests);
    } catch (error) {
      console.error("Erreur lors du chargement des demandes :", error);
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // 4. USE EFFECT
  // ============================================

  useEffect(() => {
    getRequests();
  }, []); // Exécuté 1 seule fois au montage

  // ============================================
  // 5. GESTIONNAIRES D'ÉVÉNEMENTS
  // ============================================

  const handleAccept = (requestId: string): void => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === requestId ? { ...req, status: "accepted" as const } : req,
      ),
    );
    // Ici : Appel API PATCH /requests/${requestId}/accept
  };

  const handleReject = (requestId: string): void => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === requestId ? { ...req, status: "rejected" as const } : req,
      ),
    );
    // Ici : Appel API PATCH /requests/${requestId}/reject
  };

  const handleDelete = (requestId: string): void => {
    setRequests((prev) => prev.filter((req) => req.id !== requestId));
    // Ici : Appel API DELETE /requests/${requestId}
  };

  // ============================================
  // 6. FILTRAGE
  // ============================================

  const filteredRequests: FriendRequest[] = requests.filter((req) => {
    if (filter === "all") return true;
    return req.status === filter;
  });

  // ============================================
  // 7. STATISTIQUES
  // ============================================

  const stats = {
    total: requests.length,
    pending: requests.filter((r) => r.status === "pending").length,
    accepted: requests.filter((r) => r.status === "accepted").length,
    rejected: requests.filter((r) => r.status === "rejected").length,
  };

  // ============================================
  // 8. RENDU (JSX)
  // ============================================

  if (loading) {
    return (
      <section className="p-4">
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Chargement des demandes...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="p-4">
      {/* TITRE + STATS */}
      <div className="flex flex-wrap justify-between items-center mb-6 gap-2">
        <h2 className="text-2xl font-bold">📬 Demandes d'ami</h2>
        <div className="flex flex-wrap gap-2 text-sm">
          <span className="bg-gray-100 px-3 py-1 rounded-full">
            Total : {stats.total}
          </span>
          <span className="bg-yellow-100 px-3 py-1 rounded-full">
            En attente : {stats.pending}
          </span>
          <span className="bg-green-100 px-3 py-1 rounded-full">
            Acceptées : {stats.accepted}
          </span>
          <span className="bg-red-100 px-3 py-1 rounded-full">
            Refusées : {stats.rejected}
          </span>
        </div>
      </div>

      {/* FILTRES */}
      <div className="flex flex-wrap items-center text-sm my-4 gap-2">
        <span className="font-medium">Filtrer :</span>

        <button
          type="button"
          className={`border rounded-md px-3 py-1 text-xs transition-colors ${
            filter === "all"
              ? "bg-gray-800 text-white border-gray-800"
              : "border-gray-300 bg-white hover:bg-gray-50"
          }`}
          onClick={() => setFilter("all")}
        >
          Toutes
        </button>

        <button
          type="button"
          className={`border rounded-md px-3 py-1 text-xs transition-colors ${
            filter === "pending"
              ? "bg-yellow-500 text-white border-yellow-500"
              : "border-yellow-300 bg-yellow-50 hover:bg-yellow-100"
          }`}
          onClick={() => setFilter("pending")}
        >
          ⏳ En attente ({stats.pending})
        </button>

        <button
          type="button"
          className={`border rounded-md px-3 py-1 text-xs transition-colors ${
            filter === "accepted"
              ? "bg-green-500 text-white border-green-500"
              : "border-green-300 bg-green-50 hover:bg-green-100"
          }`}
          onClick={() => setFilter("accepted")}
        >
          ✅ Acceptées ({stats.accepted})
        </button>

        <button
          type="button"
          className={`border rounded-md px-3 py-1 text-xs transition-colors ${
            filter === "rejected"
              ? "bg-red-500 text-white border-red-500"
              : "border-red-300 bg-red-50 hover:bg-red-100"
          }`}
          onClick={() => setFilter("rejected")}
        >
          ❌ Refusées ({stats.rejected})
        </button>
      </div>

      {/* LISTE DES DEMANDES */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredRequests.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            <p className="text-lg">🎉 Aucune demande à afficher</p>
            <p className="text-sm">Toutes les demandes ont été traitées !</p>
          </div>
        ) : (
          filteredRequests.map((request) => (
            <div
              key={request.id}
              className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* En-tête avec statut */}
              <div className="flex justify-between items-start mb-2">
                <Link
                  to={`/me/users/${request.userId}`}
                  className="flex items-center gap-3 flex-1"
                >
                  <img
                    src={request.user.picture}
                    alt={`${request.user.firstName} ${request.user.surname}`}
                    className="w-12 h-12 rounded-full object-cover border-2 border-gray-300"
                  />
                  <div>
                    <h3 className="font-semibold text-base">
                      {request.user.firstName} {request.user.surname}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {request.user.age} ans •{" "}
                      {request.user.gender === "male" ? "👨" : "👩"}
                    </p>
                  </div>
                </Link>
                <span
                  className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${
                    request.status === "pending"
                      ? "bg-yellow-100 text-yellow-800"
                      : request.status === "accepted"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                  }`}
                >
                  {request.status === "pending"
                    ? "⏳ En attente"
                    : request.status === "accepted"
                      ? "✅ Acceptée"
                      : "❌ Refusée"}
                </span>
              </div>

              {/* Message optionnel */}
              {request.message && (
                <div className="text-sm text-gray-600 bg-gray-50 p-2 rounded-md my-2">
                  💬 "{request.message}"
                </div>
              )}

              {/* Infos supplémentaires */}
              <div className="text-xs text-gray-500 space-y-1 mt-2">
                <p>📧 {request.user.email || "Indisponible"}</p>
                <p>📱 {request.user.phone}</p>
                <p>
                  📅 Reçue le :{" "}
                  {new Date(request.requestDate).toLocaleDateString("fr-FR")}
                </p>
              </div>

              {/* Boutons d'action (uniquement si en attente) */}
              {request.status === "pending" && (
                <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => handleAccept(request.id)}
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white text-sm font-medium py-1.5 px-3 rounded-md transition-colors"
                  >
                    ✅ Accepter
                  </button>
                  <button
                    type="button"
                    onClick={() => handleReject(request.id)}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white text-sm font-medium py-1.5 px-3 rounded-md transition-colors"
                  >
                    ❌ Refuser
                  </button>
                </div>
              )}

              {/* Bouton supprimer (pour les acceptées/refusées) */}
              {request.status !== "pending" && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => handleDelete(request.id)}
                    className="w-full text-gray-500 hover:text-red-600 text-xs transition-colors"
                  >
                    🗑️ Supprimer de la liste
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default FriendRequests;
