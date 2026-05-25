import pickle
from flask import Flask, jsonify, request
from flask_cors import CORS
from sklearn.feature_extraction.text import CountVectorizer

app = Flask(__name__)
CORS(app)  # Allow CORS for all routes

@app.route('/predict', methods=['POST'])
def home():
    try:
        if request.method == 'POST':
            data = request.get_json()
            model = pickle.load(open(r'/Users/anuraag/Desktop/HSD/hate-speech-detection-master/src/model.pkl', 'rb'))
            cv = pickle.load(open(r'/Users/anuraag/Desktop/HSD/hate-speech-detection-master/src/countVec.pkl', 'rb'))
            x = data['data']
            tx = cv.transform([x]).toarray()
            ans = model.predict(tx)
            result = 'No Hate Speech Detected' if 'No' in ans[0] else 'Hate Speech Detected'
            response = jsonify({"result": result})
            response.headers.add("Access-Control-Allow-Origin", "*")  # Set CORS header
            return response
    except Exception as e:
        print("An error occurred:", e)  # Log the error message to check what went wrong
        return jsonify({"error": "Internal Server Error"}), 500

if __name__ == '__main__':
    app.run(debug=True)