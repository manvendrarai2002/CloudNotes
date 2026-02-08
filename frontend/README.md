# CloudNotes Frontend

The frontend for CloudNotes, built with React.js.

## 🚀 Features

*   **User Authentication**: Login and Register pages.
*   **Notes Dashboard**: View, add, edit, and delete notes.
*   **Responsive**: Adapts to different screen sizes.

## 🛠️ Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Variables**:
    Create a `.env` file in this directory (see `.env.example`).
    ```env
    REACT_APP_API_URL=http://localhost:5000
    ```

3.  **Run Locally**:
    ```bash
    npm start
    ```
    The app will open at `http://localhost:3000`.

## 📦 Build for Production

```bash
npm run build
```
Values in `.env` are embedded during the build.
