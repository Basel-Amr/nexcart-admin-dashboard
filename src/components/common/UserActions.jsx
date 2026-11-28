/* =========================================
   NEXCART - USER ACTIONS
   Real API Integration + Notifications
========================================= */

import { useState } from "react";
import { toast } from "react-toastify";
import {
  deleteUser as deleteUserApi,
  getUsers as getUsersApi,
} from "../../api/users";

function UserActions({ user, onEdit, onUsersChange }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const userId = user?._id ?? user?.id;
  const username = user?.username || user?.name || "this user";
  const isAdmin = user?.role?.toLowerCase() === "admin";

  // =========================================
  // REFRESH USERS FROM API
  // =========================================

  const refreshUsers = async () => {
    if (!onUsersChange) return;

    const response = await getUsersApi();

    const updatedUsers = Array.isArray(response)
      ? response
      : (response?.users ?? response?.data?.users ?? response?.data);

    if (!Array.isArray(updatedUsers)) {
      throw new Error("Unable to refresh the users list.");
    }

    onUsersChange(updatedUsers);
  };

  // =========================================
  // EDIT USER
  // =========================================

  const handleEdit = () => {
    if (!onEdit) return;

    onEdit(user);
  };

  // =========================================
  // TOGGLE USER ROLE
  // =========================================

  const handleToggleRole = () => {
    toast.info(
      "Role changes are not connected yet. We need to verify the API's admin role-update endpoint first.",
      {
        position: "top-right",
        autoClose: 4500,
      },
    );
  };

  // =========================================
  // DELETE USER
  // =========================================

  const handleDelete = async () => {
    if (!userId) {
      toast.error("Unable to delete user: User ID is missing.");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to permanently delete ${username}?`,
    );

    if (!confirmed || isDeleting) return;

    setIsDeleting(true);

    const loadingToast = toast.loading(`Deleting ${username}...`, {
      position: "top-right",
    });

    try {
      // Delete user through the real API.
      await deleteUserApi(userId);

      // Refresh the table from the backend.
      await refreshUsers();

      toast.update(loadingToast, {
        render: `${username} has been deleted successfully!`,
        type: "success",
        isLoading: false,
        autoClose: 3500,
        closeButton: true,
      });
    } catch (error) {
      console.error("Delete user failed:", error);

      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Something went wrong while deleting this user.";

      toast.update(loadingToast, {
        render: `Failed to delete ${username}: ${message}`,
        type: "error",
        isLoading: false,
        autoClose: 5000,
        closeButton: true,
      });
    } finally {
      setIsDeleting(false);
    }
  };

  // =========================================
  // ACTION BUTTONS
  // =========================================

  const actionButtons = [
    {
      name: "Edit user",
      icon: "fa-solid fa-pen",
      onClick: handleEdit,

      color: `
        bg-blue-500/10
        text-blue-500
        border-blue-500/20
        hover:bg-blue-500
        hover:text-white
        hover:border-blue-500
        hover:shadow-blue-500/25
      `,
    },

    {
      name: isAdmin ? "Change to customer" : "Promote to admin",

      icon: isAdmin ? "fa-solid fa-user" : "fa-solid fa-shield-halved",

      onClick: handleToggleRole,

      color: `
        bg-emerald-500/10
        text-emerald-500
        border-emerald-500/20
        hover:bg-emerald-500
        hover:text-white
        hover:border-emerald-500
        hover:shadow-emerald-500/25
      `,
    },

    {
      name: "Delete user",
      icon: isDeleting
        ? "fa-solid fa-spinner fa-spin"
        : "fa-regular fa-trash-can",
      onClick: handleDelete,
      disabled: isDeleting,

      color: `
        bg-rose-500/10
        text-rose-500
        border-rose-500/20
        hover:bg-rose-500
        hover:text-white
        hover:border-rose-500
        hover:shadow-rose-500/25
      `,
    },
  ];

  // =========================================
  // COMPONENT UI
  // =========================================

  return (
    <div className="flex items-center justify-center gap-2">
      {actionButtons.map((action) => (
        <button
          key={action.name}
          type="button"
          onClick={action.onClick}
          disabled={action.disabled}
          title={action.name}
          aria-label={action.name}
          className={`
            group relative
            flex h-10 w-10 shrink-0
            items-center justify-center
            rounded-xl border
            text-sm
            transition-all duration-200 ease-out
            hover:-translate-y-1 hover:shadow-lg
            active:translate-y-0 active:scale-95
            focus:outline-none
            focus-visible:ring-2
            focus-visible:ring-(--nc-primary)
            focus-visible:ring-offset-2
            disabled:cursor-not-allowed
            disabled:opacity-50
            disabled:hover:translate-y-0
            ${action.color}
          `}
        >
          <i
            className={`
              ${action.icon}
              transition-transform duration-200
              group-hover:scale-110
            `}
          />
        </button>
      ))}
    </div>
  );
}

export default UserActions;
