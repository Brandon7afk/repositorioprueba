// src/models/User.js
export class User {
  constructor(name, email, type, favorites = []) {
    this.name = name;
    this.email = email;
    this.type = type;
    this.favorites = favorites;
    this.joinDate = new Date();
  }

  getUserInfo() {
    return `${this.name} (${this.email}) - ${this.type}`;
  }

  addFavorite(gameId) {
    if (!this.favorites.includes(gameId)) {
      this.favorites.push(gameId);
      return true;
    }
    return false;
  }

  removeFavorite(gameId) {
    const index = this.favorites.indexOf(gameId);
    if (index > -1) {
      this.favorites.splice(index, 1);
      return true;
    }
    return false;
  }

  isPremium() {
    return this.type === "premium";
  }

  getFavoritesCount() {
    return this.favorites.length;
  }
}
