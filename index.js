const baseUrl = "https://restmusicrecord20260414214644-dgetf7apbvavf4fq.polandcentral-01.azurewebsites.net/api/MusicRecord"
const authUrl = "https://restmusicrecord20260414214644-dgetf7apbvavf4fq.polandcentral-01.azurewebsites.net/api/Auth/login"

Vue.createApp({
    data() {
        return {
            records: [],
            artistToGetBy: "",
            idToGetBy: null,
            singleRecord: null,
            deleteId: null,
            deleteMessage: "",
            addData: { title: "", artist: "", duration: null, publicationYear: null },
            addMessage: "",
            updateData: { id: null, title: "", artist: "", duration: null, publicationYear: null },
            updateMessage: "",

            // 🔐 LOGIN
            loginData: {
                username: "",
                password: ""
            },
            loginMessage: "",
            token: null,
            isLoggedIn: false
        }
    },

    methods: {

        // ===================== LOGIN =====================
        async login() {
            try {
                const response = await axios.post(authUrl, this.loginData)

                this.token = response.data.token
                localStorage.setItem("token", this.token)

                this.isLoggedIn = true
                this.loginMessage = "Login successful"

            } catch (ex) {
                this.loginMessage = "Login failed"
                alert(ex.response?.data || ex.message)
            }
        },

        logout() {
            this.token = null
            this.isLoggedIn = false
            localStorage.removeItem("token")
        },

        // ===================== AUTH HEADER =====================
        getAuthHeader() {
            return {
                headers: {
                    Authorization: "Bearer " + localStorage.getItem("token")
                }
            }
        },

        // ===================== GET ALL =====================
        async getAllRecords() {
            this.getRecords(baseUrl)
        },

        async getByArtist(artist) {
            const url = baseUrl + "?artist=" + artist
            this.getRecords(url)
        },

        async getRecords(url) {
            try {
                const response = await axios.get(url)
                this.records = response.data
            } catch (ex) {
                alert(ex.message)
            }
        },

        // ===================== GET BY ID =====================
        async getById(id) {
            if (!id || id <= 0) return alert("Invalid ID")

            try {
                const response = await axios.get(baseUrl + "/" + id)
                this.singleRecord = response.data
            } catch (ex) {
                this.singleRecord = null
                alert(ex.message)
            }
        },

        // ===================== DELETE =====================
        async deleteRecord(id) {
            if (!id || id <= 0) return alert("Invalid ID")

            try {
                const response = await axios.delete(
                    baseUrl + "/" + id,
                    this.getAuthHeader()
                )

                this.deleteMessage = response.status + " " + response.statusText
                this.getAllRecords()

            } catch (ex) {
                alert(ex.response?.data || ex.message)
            }
        },

        // ===================== ADD =====================
        async addRecord() {
            try {
                const response = await axios.post(
                    baseUrl,
                    this.addData,
                    this.getAuthHeader()
                )

                this.addMessage = response.status + " " + response.statusText
                this.getAllRecords()

            } catch (ex) {
                alert(ex.response?.data || ex.message)
            }
        },

        // ===================== UPDATE =====================
        async updateRecord() {
            if (!this.updateData.id || this.updateData.id <= 0)
                return alert("Invalid ID")

            try {
                const response = await axios.put(
                    baseUrl + "/" + this.updateData.id,
                    this.updateData,
                    this.getAuthHeader()
                )

                this.updateMessage = response.status + " " + response.statusText
                this.getAllRecords()

            } catch (ex) {
                alert(ex.response?.data || ex.message)
            }
        }
    }
}).mount("#app")