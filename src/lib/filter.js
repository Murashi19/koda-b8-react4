/**
 * @typedef {Object} user
 * @property {number} id - ID user.
 * @property {string} name - Nama user.
 * @property {string} email - Email user.
 */

/**
 * Mencari user berdasarkan nama.
 *
 * @param {User[]} users - Array sumber data user.
 * @param {string} searchName - Nama user yang dicari.
 * @returns {User[]} Daftar user yang sesuai dengan kata kunci.
 *
 */
export function filterUsers(users, searchName) {
    if (!Array.isArray(users)) {
        throw new Error("Parameter pertama harus berupa array");
    }

    if (typeof searchName !== "string") {
        throw new Error("Parameter kedua harus berupa string");
    }

    return users.filter((user) =>
        user.name.toLowerCase().includes(searchName.toLowerCase())
    );
}