/* fields: group,name,demo, def, why, how, where, math, steps(|), example, python, pros, cons, metrics, q:[question, correct, wrong, wrong] */
const TOPICS=[
{g:0,n:"Introduction to Machine Learning",d:"threshold",
def:"Machine Learning builds functions from data so that performance on a task improves with experience, without hand-writing every rule.",
why:"Many patterns (spam, demand, faces) are too complex to program rule by rule.",
how:"Choose a model family, define a loss, and search for the parameters that minimise the loss on training data. Then test on unseen data.",
where:"Recommendation, forecasting, medical screening, fraud detection.",
m:"f* = argmin over f ∈ H of (1/n) Σ L(yᵢ, f(xᵢ))",
s:"Collect examples|Choose features and a model|Minimise a loss|Evaluate on unseen data",
ex:"Study hours [1,2,6,7] with results [fail,fail,pass,pass]. A threshold at 4 hours (midpoint of 2 and 6) classifies all four correctly. A new student with 5 hours is predicted to pass.",
py:`import numpy as np
from sklearn.tree import DecisionTreeClassifier
X = np.array([[1],[2],[6],[7]]); y = [0,0,1,1]
m = DecisionTreeClassifier().fit(X, y)
print(m.predict([[5]]))   # [1]`,
pro:"Learns patterns from data; improves with more examples.",con:"Needs representative data; can learn bias and overfit.",met:"Task dependent: accuracy, F1, RMSE.",
q:[["Supervised learning needs:","Labelled examples","No data","Only unlabelled data"],["Generalisation means:","Performing well on unseen data","Memorising training data","Using more parameters"]]},
{g:0,n:"Mathematical Foundations",d:"gd",
def:"Linear algebra, calculus, probability and optimisation form the language of Machine Learning.",
why:"Data are vectors and matrices, learning is optimisation, and uncertainty is probability.",
how:"A loss function is differentiated and gradient descent moves the parameters against the gradient.",
where:"Training linear models and neural networks, PCA, Bayesian inference.",
m:"w(t+1) = w(t) − η ∇L(w(t))\nP(A|B) = P(B|A)P(A) / P(B)\nA v = λ v",
s:"Write the loss|Compute the gradient|Take a step of size η|Repeat until the gradient is near zero",
ex:"L(w) = (w−3)², w₀ = 0, η = 0.1. Gradient at 0 is −6, so w₁ = 0.6. Gradient at 0.6 is −4.8, so w₂ = 1.08. The iterates approach 3.",
py:`w, eta = 0.0, 0.1
for t in range(50):
    w -= eta * 2 * (w - 3)
print(round(w, 4))   # 3.0`,
pro:"Gives guarantees and explains model behaviour.",con:"Non-convex losses may have many local minima; step size needs care.",met:"Loss value, gradient norm, convergence rate.",
q:[["For L(w)=(w−3)², the minimiser is:","3","0","−3"],["A step size that is far too large causes:","Divergence","Faster guaranteed convergence","No change"]]},
{g:1,n:"Data Representation",d:"distance",
def:"Representation turns objects into numbers: feature vectors, matrices, one-hot codes, images and tensors.",
why:"Algorithms operate on numbers, and geometry in feature space decides similarity.",
how:"A dataset is an n × p matrix X. Categories become one-hot vectors; images become pixel arrays.",
where:"Text (bag of words), images, sensor and sales tables.",
m:"‖x−y‖₂ = √Σ(xⱼ−yⱼ)²     ‖x−y‖₁ = Σ|xⱼ−yⱼ|     cos θ = x·y / (‖x‖‖y‖)",
s:"List the attributes|Encode categories|Scale numbers|Stack rows into X",
ex:"x = (3,4), y = (0,0): Euclidean distance = 5, Manhattan distance = 7.",
py:`import numpy as np
from sklearn.preprocessing import OneHotEncoder
print(np.linalg.norm([3,4]))            # 5.0
pack = [["PET"],["Glass"],["PET"]]
print(OneHotEncoder().fit_transform(pack).toarray())`,
pro:"A good representation makes simple models strong.",con:"One-hot coding can create very wide, sparse data.",met:"Dimensionality, sparsity, downstream model error.",
q:[["Manhattan distance from (0,0) to (3,4):","7","5","12"],["A nominal category is best encoded as:","One-hot vector","Raw ID number","Its row number"]]},
{g:1,n:"Scikit-learn",d:"scaling",
def:"Scikit-learn is a Python library with a consistent fit / predict / transform interface.",
why:"It gives tested implementations and pipelines that prevent data leakage.",
how:"Estimators learn with fit(); transformers change data with transform(); Pipeline chains them.",
where:"Teaching, research prototypes and tabular ML in industry.",
m:"Standardisation: z = (x − μ) / σ, with μ and σ estimated on training data only",
s:"Split data|Build a Pipeline|Fit on training data|Score on test data",
ex:"[2,4,6]: μ = 4, σ = 1.633, so z = [−1.225, 0, 1.225].",
py:`from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
X, y = load_iris(return_X_y=True)
Xa, Xb, ya, yb = train_test_split(X, y, random_state=0, stratify=y)
m = make_pipeline(StandardScaler(), KNeighborsClassifier()).fit(Xa, ya)
print(m.score(Xb, yb))`,
pro:"Simple, consistent, well documented.",con:"Not designed for deep learning or very large distributed data.",met:"accuracy_score, f1_score, mean_squared_error.",
q:[["Which method learns parameters?","fit","predict","score"],["A Pipeline helps avoid:","Data leakage","All overfitting","Missing libraries"]]},
{g:1,n:"Data Acquisition and Web Scraping",d:"scrape",
def:"Collecting data from files, databases, APIs or web pages.",
why:"A model can only be as good as the data collected for it.",
how:"Prefer an API or download. When scraping, check robots.txt and terms of use, request slowly, parse HTML and validate the fields.",
where:"Price monitoring, weather feeds, research corpora.",
m:"Sample mean x̄ = (1/n) Σ xᵢ, used to check collected values",
s:"Check permission|Fetch the page|Parse elements|Validate and save",
ex:"Three scraped prices 80, 150, 220 have mean 150.",
py:`from bs4 import BeautifulSoup
html = "<table><tr><td>Cola</td><td>80</td></tr><tr><td>Lemon</td><td>150</td></tr></table>"
rows = BeautifulSoup(html, "html.parser").find_all("tr")
data = [(r.td.text, int(r.find_all("td")[1].text)) for r in rows]
print(data)`,
pro:"Automates collection of public data.",con:"Pages change; legal and ethical limits apply.",met:"Completeness, duplicate rate, freshness.",
q:[["Before scraping a site you should:","Check its terms and robots.txt","Send requests as fast as possible","Ignore errors"],["The preferred source when available:","An official API","Screenshots","Guessing"]]},
{g:1,n:"Data Wrangling and Preprocessing",d:"wrangle",
def:"Cleaning and transforming raw data: missing values, outliers, duplicates, units and scale.",
why:"Errors and inconsistent scales distort distances, coefficients and metrics.",
how:"Inspect, impute, remove duplicates, treat outliers, scale. Fit every step on training data only.",
where:"Every real project.",
m:"Min-max: x′ = (x − min)/(max − min)\nIQR rule: outlier if x < Q1 − 1.5·IQR or x > Q3 + 1.5·IQR",
s:"Profile data|Fill missing values|Handle outliers|Scale",
ex:"[10, ?, 14, 100]: median of known values is 14, giving [10,14,14,100]. Min-max gives [0, 0.044, 0.044, 1].",
py:`import numpy as np
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import MinMaxScaler
x = np.array([[10],[np.nan],[14],[100]])
x = SimpleImputer(strategy="median").fit_transform(x)
print(MinMaxScaler().fit_transform(x).ravel().round(3))`,
pro:"Improves reliability and convergence.",con:"Careless imputation or outlier removal adds bias.",met:"Missing rate, outlier count, validation error.",
q:[["A robust fill value with outliers present:","Median","Maximum","Mean of squares"],["Min-max scaling maps the minimum to:","0","1","The mean"]]},
{g:1,n:"Feature Engineering",d:"lags",
def:"Creating informative inputs from raw fields.",
why:"Good features expose the signal that a model needs.",
how:"Build ratios, lags, rolling statistics, calendar flags and interactions using only information available at prediction time.",
where:"Demand forecasting (lags), credit scoring (ratios), text and images.",
m:"Lagₖ(t) = y(t−k)     Rolling mean = (1/w) Σₖ₌₁..w y(t−k)     Stock cover = stock / average daily sales",
s:"Understand the decision time|Create lags and ratios|Check for leakage|Keep features that help validation",
ex:"Stock 120 and average sales 30 per day give 4 days of cover. Sales [20,25,30] have rolling mean 25.",
py:`import numpy as np
s = np.array([20,25,30,28,35,40])
w = 3
roll = [s[t-w:t].mean() for t in range(w, len(s))]
print(roll)   # uses only the past`,
pro:"Often helps more than changing the algorithm.",con:"Needs domain knowledge; leakage risk.",met:"Validation gain, permutation importance.",
q:[["Which is leakage?","Using tomorrow’s sales to predict today","Using last week’s sales","Using day of week"],["Stock 90, daily sales 30. Days of cover:","3","60","120"]]},
{g:1,n:"Model Training and Validation",d:"cv",
def:"Fitting parameters on training data and estimating performance on data not used for fitting.",
why:"Training error is optimistic.",
how:"Hold-out or k-fold cross-validation; time series use walk-forward splits. Keep a final test set untouched.",
where:"Model selection and hyperparameter tuning.",
m:"CVₖ = (1/k) Σ Errorᵢ\nExpected error = bias² + variance + noise",
s:"Split into k folds|Train on k−1|Validate on the rest|Average",
ex:"Fold errors 4, 5, 3, 6, 2 give a 5-fold CV error of 4.",
py:`from sklearn.datasets import load_wine
from sklearn.model_selection import cross_val_score
from sklearn.tree import DecisionTreeClassifier
X, y = load_wine(return_X_y=True)
s = cross_val_score(DecisionTreeClassifier(random_state=0), X, y, cv=5)
print(s.mean(), s.std())`,
pro:"Honest estimate and fair comparison.",con:"Costs k trainings; random splits are wrong for time series.",met:"Mean and standard deviation across folds.",
q:[["Very low training error and high validation error indicates:","Overfitting","Underfitting","Perfect fit"],["For time-ordered data use:","Walk-forward validation","Random shuffling","Testing on training data"]]},
{g:2,n:"k-Nearest Neighbors (kNN)",d:"knn",
def:"kNN predicts from the k closest training points.",
why:"A simple non-parametric method that can form curved boundaries.",
how:"Compute distances to all training points, take the k nearest, and vote (classification) or average (regression).",
where:"Recommendation, pattern recognition, imputation.",
m:"ŷ = mode{ yᵢ : xᵢ ∈ Nₖ(x) }",
s:"Scale features|Compute distances|Sort and take k|Vote",
ex:"Query (2,2). Red at (1,1) and (1,2); blue at (2,3) and (4,4). Distances 1.41, 1, 1, 2.83. For k=3 the neighbours are two red and one blue, so the prediction is red.",
py:`from sklearn.neighbors import KNeighborsClassifier
X = [[1,1],[1,2],[2,3],[4,4]]; y = ["red","red","blue","blue"]
print(KNeighborsClassifier(3).fit(X, y).predict([[2,2]]))`,
pro:"No training phase; intuitive.",con:"Slow prediction; sensitive to scale and high dimensions.",met:"Accuracy, F1, confusion matrix.",
q:[["A very small k usually gives:","Higher variance","Higher bias","A constant prediction"],["Before kNN you should usually:","Scale the features","Delete labels","Sort by ID"]]},
{g:2,n:"Naive Bayes",d:"nb",
def:"A probabilistic classifier applying Bayes’ theorem with conditionally independent features.",
why:"Fast, works with little data and with many features.",
how:"Estimate class priors and per-feature likelihoods; choose the class with the largest posterior.",
where:"Spam filtering, document classification.",
m:"P(c|x) ∝ P(c) Πⱼ P(xⱼ|c)\nGaussian: P(xⱼ|c) = exp(−(xⱼ−μ)²/2σ²) / √(2πσ²)",
s:"Estimate priors|Estimate likelihoods|Multiply (add logs)|Pick the largest",
ex:"P(spam)=0.4, P(“free”|spam)=0.5, P(“free”|ham)=0.1. P(spam|“free”) = 0.20/(0.20+0.06) = 0.769.",
py:`from sklearn.datasets import load_iris
from sklearn.naive_bayes import GaussianNB
X, y = load_iris(return_X_y=True)
print(GaussianNB().fit(X, y).predict_proba(X[:1]).round(3))`,
pro:"Very fast; good baseline.",con:"Independence is rarely true; probabilities can be overconfident.",met:"Accuracy, F1, log loss.",
q:[["The “naive” assumption is:","Features independent given the class","Classes are equal","Data are linear"],["Posterior is proportional to:","Prior × likelihood","Prior + evidence","Likelihood ÷ prior"]]},
{g:2,n:"Linear Regression",d:"linreg",
def:"Predicts a continuous value as a linear function of the features.",
why:"Interpretable and a standard baseline.",
how:"Minimise squared error with the normal equation or gradient descent.",
where:"Price and demand estimation, trend analysis.",
m:"ŷ = β₀ + βᵀx     β = (XᵀX)⁻¹Xᵀy     MSE = (1/n) Σ (yᵢ − ŷᵢ)²",
s:"Centre the data|Compute slope Sxy/Sxx|Compute intercept|Check residuals",
ex:"x=[1,2,3], y=[2,4,5]: slope = 3/2 = 1.5, intercept = 0.667, R² = 0.964.",
py:`from sklearn.linear_model import LinearRegression
m = LinearRegression().fit([[1],[2],[3]], [2,4,5])
print(m.coef_, m.intercept_, m.score([[1],[2],[3]], [2,4,5]))`,
pro:"Closed form, explainable.",con:"Assumes linearity; sensitive to outliers.",met:"MSE, RMSE, MAE, R².",
q:[["Least squares minimises:","Sum of squared residuals","Sum of residuals","Number of features"],["R² = 1 means:","A perfect fit on those data","No relationship","Certain generalisation"]]},
{g:2,n:"Logistic Regression",d:"logreg",
def:"A linear classifier that outputs a probability using the sigmoid function.",
why:"Gives interpretable probabilities and a strong baseline.",
how:"Minimise cross-entropy by gradient descent, then apply a threshold.",
where:"Credit risk, disease risk, churn, stock-out baseline.",
m:"p = 1 / (1 + e^−(w·x+b))     L = −(1/n) Σ [y ln p + (1−y) ln(1−p)]",
s:"Compute z|Apply sigmoid|Compute loss|Update weights",
ex:"w=1.2, b=−3, x=3: z=0.6, p=0.646. If y=1 the loss is −ln 0.646 = 0.437.",
py:`from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
X, y = load_breast_cancer(return_X_y=True)
m = make_pipeline(StandardScaler(), LogisticRegression()).fit(X, y)
print(m.predict_proba(X[:2]).round(3))`,
pro:"Probabilistic, fast, convex loss.",con:"Linear boundary unless features are engineered.",met:"Log loss, precision, recall, F1, ROC-AUC, PR-AUC.",
q:[["sigmoid(0) equals:","0.5","0","1"],["Its loss function is:","Cross-entropy","Hinge","Gini"]]},
{g:2,n:"Support Vector Machines (SVM)",d:"svm",
def:"Finds the separating hyperplane with the largest margin.",
why:"A large margin tends to generalise well; kernels allow curved boundaries.",
how:"Minimise hinge loss plus a norm penalty. Points on or inside the margin determine the solution.",
where:"Text classification, bioinformatics, image recognition.",
m:"min ½‖w‖² + C Σ max(0, 1 − yᵢ(w·xᵢ+b))     margin width = 2/‖w‖\nRBF kernel: K(x,z) = exp(−γ‖x−z‖²)",
s:"Scale data|Choose C and kernel|Optimise|Classify by sign of f(x)",
ex:"w=(1,1), b=−3: point (3,2) has f=2, so class +1. Margin width = 2/√2 = 1.414.",
py:`from sklearn.datasets import make_moons
from sklearn.svm import SVC
X, y = make_moons(200, noise=.2, random_state=0)
m = SVC(kernel="rbf", C=1, gamma=1).fit(X, y)
print(m.score(X, y), m.n_support_)`,
pro:"Effective in high dimensions.",con:"Slow on very large data; C and γ need tuning.",met:"Accuracy, F1, margin, number of support vectors.",
q:[["Support vectors are:","Points on or inside the margin","All points","The class means"],["A large C:","Penalises violations more strongly","Ignores errors","Removes the margin"]]},
{g:2,n:"Decision Trees",d:"tree",
def:"A tree of if-then splits that partitions feature space.",
why:"Readable rules; handles non-linear effects without scaling.",
how:"Greedily choose the split with the largest impurity reduction, recursively.",
where:"Triage rules, credit decisions.",
m:"Gini = 1 − Σ pₖ²     Entropy = −Σ pₖ log₂ pₖ     Gain = I(parent) − Σ (nᵢ/n) I(childᵢ)",
s:"Try every threshold|Pick the best gain|Recurse|Stop at max depth",
ex:"Parent 5/5 has Gini 0.5. Children (4,1) and (1,4) each have 0.32. Gain = 0.18.",
py:`from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier, export_text
X, y = load_iris(return_X_y=True)
m = DecisionTreeClassifier(max_depth=2, random_state=0).fit(X, y)
print(export_text(m))`,
pro:"Interpretable; little preprocessing.",con:"Deep trees overfit and are unstable.",met:"Accuracy, F1, Gini importance.",
q:[["Gini of a pure node:","0","0.5","1"],["One way to limit overfitting:","Restrict depth","Add duplicate rows","Grow until pure"]]},
{g:2,n:"Random Forests",d:"forest",
def:"An ensemble of trees trained on bootstrap samples with random feature choice.",
why:"Averaging reduces the variance of single trees.",
how:"Bootstrap, grow a tree with random features, repeat, then vote.",
where:"Tabular prediction, feature importance.",
m:"ŷ = mode{T₁(x),…,T_B(x)}     Var = ρσ² + (1−ρ)σ²/B",
s:"Draw bootstrap sample|Grow tree|Repeat B times|Vote",
ex:"Five trees vote 1,0,1,1,0: prediction 1 with vote share 0.6.",
py:`from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
X, y = load_breast_cancer(return_X_y=True)
m = RandomForestClassifier(200, oob_score=True, random_state=0).fit(X, y)
print(round(m.oob_score_, 3))`,
pro:"Robust and accurate with little tuning.",con:"Less interpretable; larger and slower.",met:"OOB score, F1, ROC-AUC.",
q:[["Random forests mainly reduce:","Variance","Number of samples","Label noise to zero"],["Each tree is trained on:","A bootstrap sample","The test set","Identical data only"]]},
{g:3,n:"Principal Component Analysis (PCA)",d:"pca",
def:"Projects data onto orthogonal directions of maximum variance.",
why:"Compression, visualisation and noise reduction.",
how:"Centre the data, compute the covariance matrix, take the top eigenvectors.",
where:"Image compression, genomics, exploratory analysis.",
m:"C = XᵀX/(n−1)     C vᵢ = λᵢ vᵢ     explained ratio = λᵢ / Σλ",
s:"Centre|Covariance|Eigen-decompose|Project",
ex:"C = [[2,1],[1,2]] has eigenvalues 3 and 1. PC1 = (1,1)/√2 explains 75% of the variance.",
py:`from sklearn.datasets import load_iris
from sklearn.decomposition import PCA
X, _ = load_iris(return_X_y=True)
p = PCA(2).fit(X)
print(p.explained_variance_ratio_.round(3))`,
pro:"Fast, deterministic, removes linear correlation.",con:"Linear only; components can be hard to interpret.",met:"Explained variance, reconstruction error.",
q:[["PC1 is the direction of:","Maximum variance","Minimum variance","Largest label"],["Eigenvalues 3 and 1: PC1 explains:","75%","25%","33%"]]},
{g:3,n:"Manifold Learning — MDS, Isomap and LLE",d:"manifold",
def:"Non-linear dimensionality reduction that assumes data lie near a low-dimensional curved surface.",
why:"Linear PCA cannot unroll curved structure.",
how:"MDS preserves distances. Isomap preserves shortest-path (geodesic) distances on a neighbour graph. LLE preserves local reconstruction weights.",
where:"Images of rotating objects, motion data, visualisation.",
m:"MDS: B = −½ H D² H, coordinates from top eigenvectors\nIsomap: D = shortest paths on the kNN graph\nLLE: min Σ‖xᵢ − Σ Wᵢⱼxⱼ‖², then min Σ‖yᵢ − Σ Wᵢⱼyⱼ‖²",
s:"Find neighbours|Build distances or weights|Eigen-decompose|Plot the embedding",
ex:"On a unit semicircle the two ends are 2 apart in a straight line, but π ≈ 3.14 along the curve. Isomap approximates the curve distance.",
py:`from sklearn.datasets import make_swiss_roll
from sklearn.manifold import MDS, Isomap, LocallyLinearEmbedding
X, t = make_swiss_roll(300, random_state=0)
for m in (MDS(2, random_state=0), Isomap(n_neighbors=10),
          LocallyLinearEmbedding(n_neighbors=12)):
    print(type(m).__name__, m.fit_transform(X).shape)`,
pro:"Reveals curved structure.",con:"Sensitive to neighbour count and noise; costly.",met:"Stress, reconstruction error, trustworthiness.",
q:[["Isomap preserves:","Geodesic distances","Class labels","Only variance"],["The first stage of LLE finds:","Neighbour reconstruction weights","Decision splits","Class priors"]]},
{g:3,n:"k-Means Clustering",d:"kmeans",
def:"Partitions points into k clusters around centroids.",
why:"Finds groups without labels.",
how:"Assign each point to the nearest centroid, recompute centroids, repeat until stable.",
where:"Customer segmentation, colour compression.",
m:"J = Σₖ Σ_{x∈Cₖ} ‖x − μₖ‖²",
s:"Initialise centroids|Assign|Update|Repeat",
ex:"Points 1,2,8,9 with starting centres 1 and 2: first update gives 1 and 6.33, the next gives 1.5 and 8.5.",
py:`from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
X, _ = make_blobs(300, centers=3, random_state=0)
m = KMeans(3, n_init=10, random_state=0).fit(X)
print(m.inertia_, silhouette_score(X, m.labels_))`,
pro:"Simple and scalable.",con:"Needs k; assumes compact round clusters; depends on initialisation.",met:"Inertia, silhouette score.",
q:[["k-Means is:","Unsupervised","Supervised","Reinforcement learning"],["The centroid update uses the:","Mean of assigned points","Largest point","Class label"]]},
{g:3,n:"Face Detection Pipeline",d:"face",
def:"Locating faces in an image by scanning windows and classifying each one.",
why:"It integrates representation, features, classification and post-processing.",
how:"Convert to grayscale, build an integral image, slide a window, test Haar-like contrast features, then apply non-maximum suppression. A production detector learns thousands of features with boosting (Viola–Jones) or a neural network.",
where:"Cameras, photo organisation, attendance systems (with consent).",
m:"Rectangle sum = II(D) − II(B) − II(C) + II(A)\nIoU = area(A∩B) / area(A∪B)",
s:"Grayscale|Integral image|Sliding window + features|Non-maximum suppression",
ex:"Two 10×10 boxes shifted by 5 pixels: intersection 50, union 150, IoU = 0.33.",
py:`import numpy as np
img = np.array([[1,2],[3,4]])
ii = img.cumsum(0).cumsum(1)
print(ii[-1,-1])   # 10
# Full detector (needs opencv-python and a photo):
# c = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")
# boxes = c.detectMultiScale(gray, 1.1, 5)`,
pro:"Classical cascades are very fast.",con:"Struggles with pose and lighting; bias and privacy concerns.",met:"Precision, recall, IoU, average precision.",
q:[["An integral image makes what fast?","Rectangle sums","Colour printing","Label encoding"],["Non-maximum suppression removes:","Overlapping duplicate boxes","All faces","Dark pixels"]]}
];

const $=s=>document.querySelector(s), el=(t,a={},h='')=>{const e=document.createElement(t);Object.assign(e,a);e.innerHTML=h;return e};
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const gauss=r=>Math.sqrt(-2*Math.log(r()+1e-12))*Math.cos(2*Math.PI*r());
const sum=a=>a.reduce((s,v)=>s+v,0), mean=a=>sum(a)/(a.length||1), sig=z=>1/(1+Math.exp(-Math.max(-30,Math.min(30,z))));
const d2=(a,b)=>{let s=0;for(let i=0;i<a.length;i++)s+=(a[i]-b[i])**2;return s};
const COL=['#22e3ff','#ff5fb0','#b6ff5c','#ffc24b','#a35bff'];
const f=(v,n=3)=>Number(v).toFixed(n);

/* ---------- small ML library ---------- */
function knnPred(X,y,q,k){const n=X.map((x,i)=>[d2(x,q),y[i]]).sort((a,b)=>a[0]-b[0]).slice(0,k),c={};n.forEach(v=>c[v[1]]=(c[v[1]]||0)+1);return +Object.keys(c).sort((a,b)=>c[b]-c[a])[0]}
function nbFit(X,y){const cl=[...new Set(y)].map(c=>{const R=X.filter((_,i)=>y[i]===c),mu=R[0].map((_,j)=>mean(R.map(r=>r[j]))),v=mu.map((m,j)=>mean(R.map(r=>(r[j]-m)**2))+1e-6);return{c,p:R.length/X.length,mu,v}});
 return q=>{let best,bs=-1/0;for(const k of cl){let s=Math.log(k.p);q.forEach((x,j)=>s-=.5*Math.log(2*Math.PI*k.v[j])+(x-k.mu[j])**2/(2*k.v[j]));if(s>bs){bs=s;best=k.c}}return best}}
function logFit(X,y,it=200,lr=.3,w){const n=X.length,p=X[0].length;w=w||Array(p+1).fill(0);for(let t=0;t<it;t++){const g=Array(p+1).fill(0);for(let i=0;i<n;i++){let z=w[p];for(let j=0;j<p;j++)z+=w[j]*X[i][j];const e=sig(z)-y[i];for(let j=0;j<p;j++)g[j]+=e*X[i][j];g[p]+=e}for(let j=0;j<=p;j++)w[j]-=lr*(g[j]/n+(j<p?.001*w[j]:0))}return w}
const logP=(w,x)=>sig(x.reduce((s,v,j)=>s+w[j]*v,w[x.length]));
function svmFit(X,y,C=1,it=300,w){const p=X[0].length,n=X.length;w=w||Array(p+1).fill(0);for(let t=0;t<it;t++){const lr=.1/(1+t*.01),g=w.map((v,j)=>j<p?v/(C*n):0);for(let i=0;i<n;i++){const s=y[i]?1:-1;let z=w[p];for(let j=0;j<p;j++)z+=w[j]*X[i][j];if(s*z<1){for(let j=0;j<p;j++)g[j]-=s*X[i][j]/n;g[p]-=s/n}}for(let j=0;j<=p;j++)w[j]-=lr*g[j]*3}return w}
const lin=(w,x)=>x.reduce((s,v,j)=>s+w[j]*v,w[x.length]);
function treeFit(X,y,depth,r,mtry){const cnt=a=>{const c={};a.forEach(i=>c[y[i]]=(c[y[i]]||0)+1);return c},gini=(c,n)=>1-sum(Object.values(c).map(v=>(v/n)**2));
 const build=(ids,d)=>{const c=cnt(ids),label=+Object.keys(c).sort((a,b)=>c[b]-c[a])[0];if(d>=depth||Object.keys(c).length<2)return{label};
  let feats=X[0].map((_,j)=>j);if(mtry){feats.sort(()=>r()-.5);feats=feats.slice(0,mtry)}
  let best=null,bg=gini(c,ids.length)-1e-9;
  for(const j of feats){const o=[...ids].sort((a,b)=>X[a][j]-X[b][j]),L={},R={...c},n=o.length;
   for(let k=0;k<n-1;k++){const l=y[o[k]];L[l]=(L[l]||0)+1;R[l]--;if(X[o[k]][j]===X[o[k+1]][j])continue;const g=(k+1)/n*gini(L,k+1)+(n-k-1)/n*gini(R,n-k-1);if(g<bg){bg=g;best={j,t:(X[o[k]][j]+X[o[k+1]][j])/2}}}}
  if(!best)return{label};
  return{...best,l:build(ids.filter(i=>X[i][best.j]<=best.t),d+1),r:build(ids.filter(i=>X[i][best.j]>best.t),d+1)}};
 return build(X.map((_,i)=>i),0)}
const treeP=(t,x)=>{while(t.l)t=x[t.j]<=t.t?t.l:t.r;return t.label};
function forestFit(X,y,n,depth,seed){const r=rng(seed),T=[];for(let b=0;b<n;b++){const id=X.map(()=>r()*X.length|0);T.push(treeFit(id.map(i=>X[i]),id.map(i=>y[i]),depth,r,Math.max(1,Math.round(Math.sqrt(X[0].length)))))}return x=>{const c={};T.forEach(t=>{const l=treeP(t,x);c[l]=(c[l]||0)+1});return +Object.keys(c).sort((a,b)=>c[b]-c[a])[0]}}
/* Jacobi eigen-decomposition of a symmetric matrix; returns pairs sorted descending */
function eig(M){const n=M.length,A=M.map(r=>r.slice()),V=A.map((_,i)=>A.map((_,j)=>+(i===j)));
 for(let s=0;s<30;s++){let off=0;for(let p=0;p<n;p++)for(let q=p+1;q<n;q++)off+=A[p][q]**2;if(off<1e-12)break;
  for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){if(Math.abs(A[p][q])<1e-10)continue;const th=(A[q][q]-A[p][p])/(2*A[p][q]),t=Math.sign(th||1)/(Math.abs(th)+Math.sqrt(th*th+1)),c=1/Math.sqrt(t*t+1),sn=t*c;
   for(let k=0;k<n;k++){const a=A[k][p],b=A[k][q];A[k][p]=c*a-sn*b;A[k][q]=sn*a+c*b}
   for(let k=0;k<n;k++){const a=A[p][k],b=A[q][k];A[p][k]=c*a-sn*b;A[q][k]=sn*a+c*b;const u=V[k][p],v=V[k][q];V[k][p]=c*u-sn*v;V[k][q]=sn*u+c*v}}}
 return A.map((r,i)=>({val:r[i],vec:V.map(v=>v[i])})).sort((a,b)=>b.val-a.val)}
function mds(D){const n=D.length,S=D.map(r=>r.map(v=>v*v)),rm=S.map(mean),m=mean(rm),B=S.map((r,i)=>r.map((v,j)=>-.5*(v-rm[i]-rm[j]+m))),e=eig(B);return D.map((_,i)=>[0,1].map(k=>e[k].vec[i]*Math.sqrt(Math.max(0,e[k].val))))}
const pdist=X=>X.map(a=>X.map(b=>Math.sqrt(d2(a,b))));
const nbrs=(D,k)=>D.map((r,i)=>r.map((v,j)=>[v,j]).filter(v=>v[1]!==i).sort((a,b)=>a[0]-b[0]).slice(0,k).map(v=>v[1]));
function isomap(X,k){const D=pdist(X),n=X.length,G=D.map((_,i)=>Array(n).fill(1/0));nbrs(D,k).forEach((N,i)=>{G[i][i]=0;N.forEach(j=>G[i][j]=G[j][i]=D[i][j])});for(let m=0;m<n;m++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(G[i][m]+G[m][j]<G[i][j])G[i][j]=G[i][m]+G[m][j];
 let mx=0;G.forEach(r=>r.forEach(v=>{if(v<1/0&&v>mx)mx=v}));return mds(G.map(r=>r.map(v=>v<1/0?v:mx*1.5)))}
function solve(A,b){const n=b.length,M=A.map((r,i)=>[...r,b[i]]);for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(M[r][c])>Math.abs(M[p][c]))p=r;[M[c],M[p]]=[M[p],M[c]];for(let r=c+1;r<n;r++){const q=M[r][c]/(M[c][c]||1e-12);for(let k=c;k<=n;k++)M[r][k]-=q*M[c][k]}}const x=Array(n).fill(0);for(let r=n-1;r>=0;r--){let s=M[r][n];for(let k=r+1;k<n;k++)s-=M[r][k]*x[k];x[r]=s/(M[r][r]||1e-12)}return x}
function lle(X,k){const n=X.length,N=nbrs(pdist(X),k),IW=X.map((_,i)=>X.map((_,j)=>+(i===j)));N.forEach((nb,i)=>{const Z=nb.map(j=>X[j].map((v,d)=>v-X[i][d])),G=Z.map(a=>Z.map(b=>a.reduce((s,v,d)=>s+v*b[d],0))),tr=sum(G.map((r,a)=>r[a]));G.forEach((r,a)=>r[a]+=.001*tr+1e-9);const w=solve(G,Array(k).fill(1)),s=sum(w);nb.forEach((j,a)=>IW[i][j]-=w[a]/s)});
 const M=IW[0].map((_,i)=>IW[0].map((_,j)=>{let s=0;for(let r=0;r<n;r++)s+=IW[r][i]*IW[r][j];return s})),e=eig(M);return X.map((_,i)=>[e[n-2].vec[i],e[n-3].vec[i]])}
function swiss(n,noise,seed){const r=rng(seed),X=[],t=[];for(let i=0;i<n;i++){const u=1.5*Math.PI*(1+2*(i+r())/n),h=r()*12;X.push([u*Math.cos(u)+noise*gauss(r),h-6,u*Math.sin(u)+noise*gauss(r)]);t.push(u)}return{X,t}}

/* ---------- drawing ---------- */
function plot(g,box,xr,yr){const[x,y,w,h]=box,X=v=>x+(v-xr[0])/(xr[1]-xr[0]||1)*w,Y=v=>y+h-(v-yr[0])/(yr[1]-yr[0]||1)*h;
 g.strokeStyle='#27365f';g.lineWidth=1;g.strokeRect(x,y,w,h);g.fillStyle='#8fa0c8';g.font='11px system-ui';g.fillText(f(yr[1],1),2,y+10);g.fillText(f(yr[0],1),2,y+h);g.fillText(f(xr[0],1),x,y+h+13);g.fillText(f(xr[1],1),x+w-22,y+h+13);
 return{X,Y,dot(a,b,c,r=4){g.fillStyle=c;g.beginPath();g.arc(X(a),Y(b),r,0,7);g.fill()},line(pts,c,lw=2){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](X(p[0]),Y(p[1])));g.stroke()},
  region(fn,n=48){for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=xr[0]+(i+.5)/n*(xr[1]-xr[0]),b=yr[0]+(j+.5)/n*(yr[1]-yr[0]);g.fillStyle=fn(a,b);g.fillRect(x+i*w/n,y+h-(j+1)*h/n,w/n+.6,h/n+.6)}}}}
const autoR=a=>{const lo=Math.min(...a),hi=Math.max(...a),p=(hi-lo)*.08||1;return[lo-p,hi+p]};
const full=[40,16,584,336];
const bg=c=>['rgba(34,227,255,.17)','rgba(255,95,176,.17)','rgba(182,255,92,.17)'][c];
function blobs(n,k,sp,seed,centers){const r=rng(seed),C=centers||[[-2,-1.5],[2,-1],[0,2.2],[2.8,2.5],[-2.8,2]],X=[],y=[];for(let i=0;i<n;i++){const c=i%k;X.push([C[c][0]+sp*gauss(r),C[c][1]+sp*gauss(r)]);y.push(c)}return{X,y}}
function scene(g,W,H,cam,items){const cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch),S=Math.min(W,H)*.36*cam.zoom;
 const P=p=>{const x=p[0]*cy-p[2]*sy,z=p[0]*sy+p[2]*cy,y=p[1]*cp-z*sp,z2=p[1]*sp+z*cp,k=3.6/(3.6+z2);return[W/2+x*S*k,H/2-y*S*k,z2,k]};
 items.map(it=>{const q=it.p.map(P);return{it,q,z:mean(q.map(v=>v[2]))}}).sort((a,b)=>b.z-a.z).forEach(({it,q})=>{g.beginPath();if(q.length===1){g.fillStyle=it.c;g.arc(q[0][0],q[0][1],(it.r||3)*q[0][3],0,7);g.fill();return}q.forEach((v,i)=>g[i?'lineTo':'moveTo'](v[0],v[1]));if(q.length>2){g.closePath();g.fillStyle=it.c;g.fill()}else{g.strokeStyle=it.c;g.lineWidth=it.w||1;g.stroke()}})}
const axes=()=>[[[1,0,0],'#ff5fb0'],[[0,1,0],'#b6ff5c'],[[0,0,1],'#22e3ff']].map(([a,c])=>({p:[a.map(v=>-v*1.1),a.map(v=>v*1.1)],c:c+'66'}));
const surface=(fn,n,col)=>{const o=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){const p=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>{const x=a/n*2-1,z=b/n*2-1;return[x,fn(x,z),z]});o.push({p,c:col(mean(p.map(v=>v[1])))})}return o};
const hue=v=>`hsla(${210+v*110},90%,60%,.55)`;

/* ---------- demos: p=[key,label,min,max,step,default]; make(params,seed) -> {n,draw(g,W,H,step),items(step)} ---------- */
const DEMOS={
threshold:{t:"Learning a decision threshold",p:[['noise','Noise',0,2,.1,.6]],make(P,s){const r=rng(s),X=Array.from({length:40},()=>r()*8),y=X.map(x=>+(x+P.noise*gauss(r)>4));return{n:41,draw(g,W,H,k){const t=k*.2,a=plot(g,full,[0,8],[-.3,1.3]);X.forEach((x,i)=>a.dot(x,y[i],COL[y[i]]));a.line([[t,-.3],[t,1.3]],'#fff');const acc=mean(X.map((x,i)=>+((x>t)==y[i])));let bt=0,ba=0;for(let i=0;i<=k;i++){const v=mean(X.map((x,j)=>+((x>i*.2)==y[j])));if(v>ba){ba=v;bt=i*.2}}return`Threshold ${f(t,1)} → accuracy ${f(acc*100,1)}%. Best so far: ${f(bt,1)} (${f(ba*100,1)}%).`}}}},
gd:{t:"Gradient descent on L(w) = (w−3)²",p:[['lr','Learning rate η',.02,1.05,.01,.1],['w0','Start w₀',-4,10,.5,0]],make(P){const w=[P.w0];for(let i=0;i<30;i++)w.push(w[i]-P.lr*2*(w[i]-3));return{n:31,draw(g,W,H,k){const m=Math.max(7,...w.slice(0,k+1).map(v=>Math.abs(v-3))),a=plot(g,full,[3-m,3+m],[0,m*m]);a.line(Array.from({length:81},(_,i)=>{const x=3-m+i*m/40;return[x,(x-3)**2]}),'#a35bff');a.line(w.slice(0,k+1).map(v=>[v,(v-3)**2]),'#22e3ff88');a.dot(w[k],(w[k]-3)**2,'#fff',6);return`Step ${k}: w = ${f(w[k],4)}, loss = ${f((w[k]-3)**2,4)}, gradient = ${f(2*(w[k]-3),4)}${P.lr>=1?'\nη ≥ 1: the iterates do not converge.':''}`}}}},
distance:{t:"Distances between two vectors",p:[['x','Point x₁',-5,5,.5,3],['y','Point x₂',-5,5,.5,4]],make(P){return{n:2,draw(g,W,H,k){const a=plot(g,[152,16,336,336],[-6,6],[-6,6]);a.line([[0,0],[P.x,P.y]],'#22e3ff');a.line([[0,0],[P.x,0],[P.x,P.y]],'#ff5fb0');a.dot(0,0,'#fff');a.dot(P.x,P.y,'#22e3ff',6);return`Euclidean = ${f(Math.hypot(P.x,P.y))} (blue)\nManhattan = ${f(Math.abs(P.x)+Math.abs(P.y))} (pink)\nChebyshev = ${f(Math.max(Math.abs(P.x),Math.abs(P.y)))}`}}}},
scaling:{t:"Why scaling matters for kNN (Wine data, 5-fold CV)",p:[['k','Neighbours k',1,21,2,5]],make(P){const d=DATA.wine,raw=cv(d.X,d.y,'knn',{k:P.k},false),sc=cv(d.X,d.y,'knn',{k:P.k},true);return{n:2,draw(g){[[raw.acc,'Raw features'],[sc.acc,'Standardised']].forEach(([v,l],i)=>{g.fillStyle=COL[i];g.fillRect(150+i*200,330-v*280,130,v*280);g.fillStyle='#fff';g.font='15px system-ui';g.fillText(l,160+i*200,352);g.fillText(f(v*100,1)+'%',190+i*200,320-v*280)});return`Accuracy without scaling ${f(raw.acc*100,1)}%, with scaling ${f(sc.acc*100,1)}%.`}}}},
scrape:{t:"Parsing an HTML price table (sample page)",p:[['rows','Rows on page',2,8,1,4]],make(P,s){const r=rng(s),names=['Cola 250ml','Lemon 500ml','Orange 1L','Cola 1.5L','Water 500ml','Mango 250ml','Lemon 2.25L','Soda 1L'];const html='<table>'+names.slice(0,P.rows).map(n=>`<tr><td>${n}</td><td>${50+10*(r()*25|0)}</td></tr>`).join('')+'</table>';const rows=[...new DOMParser().parseFromString(html,'text/html').querySelectorAll('tr')].map(t=>[...t.children].map(c=>c.textContent));return{n:P.rows+1,draw(g,W,H,k){g.font='14px ui-monospace,monospace';rows.forEach((row,i)=>{g.fillStyle=i<k?'#b6ff5c':'#66739a';g.fillText(`<tr> ${row[0]} | ${row[1]}`,30,40+i*36);if(i<k)g.fillText(`→ {name:"${row[0]}", price:${row[1]}}`,300,40+i*36)});const v=rows.slice(0,k).map(x=>+x[1]);return`Parsed ${k} of ${rows.length} rows with the browser's HTML parser.${k?' Mean price = '+f(mean(v),1):''}`}}}},
wrangle:{t:"Cleaning pipeline",p:[['miss','Missing %',0,40,5,15],['out','Outliers',0,6,1,3]],make(P,s){const r=rng(s),raw=Array.from({length:40},()=>50+8*gauss(r));for(let i=0;i<P.out;i++)raw[r()*40|0]=110+r()*30;const miss=raw.map(v=>r()*100<P.miss?null:v),kn=miss.filter(v=>v!==null).sort((a,b)=>a-b),q=p=>{const i=p*(kn.length-1),l=i|0;return kn[l]+(kn[Math.min(l+1,kn.length-1)]-kn[l])*(i-l)},med=q(.5),I=q(.75)-q(.25),lo=q(.25)-1.5*I,hi=q(.75)+1.5*I,a=miss.map(v=>v===null?med:v),b=a.map(v=>Math.max(lo,Math.min(hi,v))),mn=Math.min(...b),mx=Math.max(...b),c=b.map(v=>(v-mn)/(mx-mn));const st=[miss,a,b,c];return{n:4,draw(g,W,H,k){const v=st[k],ax=plot(g,full,[0,40],k===3?[0,1]:[0,150]);v.forEach((y,i)=>y===null?ax.dot(i+.5,4,'#ffc24b',5):ax.dot(i+.5,y,'#22e3ff'));const kv=v.filter(x=>x!==null);return['1. Raw data (orange = missing)','2. Median imputation','3. IQR outlier clipping','4. Min-max scaling'][k]+`\nMissing: ${40-kv.length}  Mean: ${f(mean(kv))}  Max: ${f(Math.max(...kv))}`}}}},
lags:{t:"Rolling-mean and lag features (synthetic sales)",p:[['w','Window',2,14,1,7]],make(P,s){const r=rng(s),y=Array.from({length:60},(_,t)=>50+.3*t+10*Math.sin(t*2*Math.PI/7)+5*gauss(r));return{n:61-P.w,draw(g,W,H,k){const t=P.w+k-1,a=plot(g,full,[0,60],autoR(y));a.line(y.map((v,i)=>[i,v]),'#22e3ff');const rm=[];for(let i=P.w;i<=t;i++)rm.push([i,mean(y.slice(i-P.w,i))]);a.line(rm,'#ffc24b',3);const day=Math.min(59,t);return`Day ${t}: lag-1 = ${f(y[t-1],1)}, rolling mean(${P.w}) = ${f(mean(y.slice(t-P.w,t)),1)}. Only past days are used.`}}}},
cv:{t:"Polynomial degree and 5-fold cross-validation",p:[['deg','Degree',1,9,1,3],['noise','Noise',.05,.6,.05,.2]],make(P,s){const r=rng(s),X=Array.from({length:30},()=>r()*2-1),y=X.map(x=>Math.sin(3*x)+P.noise*gauss(r));const fit=(ids,d)=>{const A=[],b=[];for(let i=0;i<=d;i++){A.push([]);for(let j=0;j<=d;j++)A[i].push(sum(ids.map(k=>X[k]**(i+j)))+(i===j?1e-8:0));b.push(sum(ids.map(k=>y[k]*X[k]**i)))}return solve(A,b)},ev=(w,x)=>w.reduce((s,v,i)=>s+v*x**i,0),mse=(w,ids)=>mean(ids.map(i=>(ev(w,X[i])-y[i])**2));const all=X.map((_,i)=>i),w=fit(all,P.deg),errs=[0,1,2,3,4].map(k=>mse(fit(all.filter(i=>i%5!==k),P.deg),all.filter(i=>i%5===k)));return{n:6,draw(g,W,H,k){const a=plot(g,full,[-1,1],[-2,2]);g.save();g.beginPath();g.rect(...full);g.clip();X.forEach((x,i)=>a.dot(x,y[i],k&&i%5===k-1?'#ffc24b':'#22e3ff'));const wk=k?fit(all.filter(i=>i%5!==k-1),P.deg):w;a.line(Array.from({length:121},(_,i)=>[i/60-1,ev(wk,i/60-1)]),'#ff5fb0');g.restore();return(k?`Fold ${k} (orange held out): validation MSE ${f(errs[k-1])}`:'Fit on all data. Press Next to see each fold.')+`\nTraining MSE ${f(mse(w,all))} | 5-fold CV MSE ${f(mean(errs))}`}}}},
knn:{t:"k-Nearest Neighbors",p:[['k','k',1,25,2,5],['qx','Query x',-4,4,.2,0],['qy','Query y',-4,4,.2,0]],make(P,s){const{X,y}=blobs(90,3,1.1,s),q=[P.qx,P.qy],o=X.map((x,i)=>[d2(x,q),i]).sort((a,b)=>a[0]-b[0]);return{n:P.k+1,draw(g,W,H,k){const a=plot(g,full,[-5,5],[-5,5]);a.region((u,v)=>bg(knnPred(X,y,[u,v],P.k)),36);X.forEach((x,i)=>a.dot(x[0],x[1],COL[y[i]]));const c=[0,0,0];o.slice(0,k).forEach(([,i])=>{a.line([q,X[i]],'#fff',1);c[y[i]]++});a.dot(q[0],q[1],'#fff',7);return`${k} neighbour(s) shown. Votes: cyan ${c[0]}, pink ${c[1]}, green ${c[2]}.\nPrediction with k=${P.k}: ${['cyan','pink','green'][knnPred(X,y,q,P.k)]}`}}}},
nb:{t:"Gaussian Naive Bayes",p:[['sp','Class spread',.4,2,.1,1],['n','Samples',30,150,10,90]],make(P,s){const{X,y}=blobs(P.n,3,P.sp,s),h=nbFit(X,y);return{n:2,draw(g,W,H,k){const a=plot(g,full,[-5,5],[-5,5]);if(k)a.region((u,v)=>bg(h([u,v])));X.forEach((x,i)=>a.dot(x[0],x[1],COL[y[i]]));return k?`Decision regions from estimated priors, means and variances. Training accuracy ${f(100*mean(X.map((x,i)=>+(h(x)===y[i]))),1)}%.`:'Data. Press Next to fit the model.'}}}},
linreg:{t:"Linear regression by gradient descent",p:[['slope','True slope',-3,3,.5,1.5],['noise','Noise',0,4,.25,1],['lr','Learning rate',.01,.5,.01,.1]],make(P,s){const r=rng(s),X=Array.from({length:40},()=>r()*4-2),y=X.map(x=>P.slope*x+1+P.noise*gauss(r)),hist=[[0,0]];for(let t=0;t<60;t++){const[w,b]=hist[t],e=X.map((x,i)=>w*x+b-y[i]);hist.push([w-P.lr*2*mean(e.map((v,i)=>v*X[i])),b-P.lr*2*mean(e)])}const mx=mean(X),my=mean(y),w=sum(X.map((x,i)=>(x-mx)*(y[i]-my)))/sum(X.map(x=>(x-mx)**2)),b=my-w*mx;return{n:61,draw(g,W,H,k){const a=plot(g,full,[-2,2],autoR(y)),[wk,bk]=hist[k];X.forEach((x,i)=>{a.line([[x,y[i]],[x,wk*x+bk]],'#ffc24b55',1);a.dot(x,y[i],'#22e3ff')});a.line([[-2,-2*wk+bk],[2,2*wk+bk]],'#ff5fb0',3);const mse=mean(X.map((x,i)=>(wk*x+bk-y[i])**2)),sst=mean(y.map(v=>(v-my)**2));return`Iteration ${k}: y = ${f(wk)}x + ${f(bk)} | MSE ${f(mse)} | R² ${f(1-mse/sst)}\nLeast-squares solution: y = ${f(w)}x + ${f(b)}`}}}},
logreg:{t:"Logistic regression training",p:[['sp','Class overlap',.4,2.5,.1,1],['lr','Learning rate',.05,1,.05,.3]],make(P,s){const{X,y}=blobs(80,2,P.sp,s,[[-1.5,-1],[1.5,1]]),h=[[0,0,0]];for(let t=0;t<30;t++)h.push(logFit(X,y,5,P.lr,h[t].slice()));return{n:31,draw(g,W,H,k){const w=h[k],a=plot(g,full,[-5,5],[-5,5]);a.region((u,v)=>{const p=logP(w,[u,v]);return`rgba(${34+221*p|0},${227-132*p|0},${255-79*p|0},${.06+Math.abs(p-.5)*.4})`});X.forEach((x,i)=>a.dot(x[0],x[1],COL[y[i]]));const loss=-mean(X.map((x,i)=>{const p=Math.min(1-1e-9,Math.max(1e-9,logP(w,x)));return y[i]?Math.log(p):Math.log(1-p)}));return`Gradient step ${k*5}: log loss ${f(loss)}, accuracy ${f(100*mean(X.map((x,i)=>+((logP(w,x)>=.5)==y[i]))),1)}%`}}}},
svm:{t:"Linear soft-margin SVM",p:[['C','C',.05,10,.05,1],['sp','Class spread',.3,2,.1,.8]],make(P,s){const{X,y}=blobs(80,2,P.sp,s,[[-1.5,-1],[1.5,1]]),h=[[0,0,0]];for(let t=0;t<25;t++)h.push(svmFit(X,y,P.C,20,h[t].slice()));return{n:26,draw(g,W,H,k){const w=h[k],a=plot(g,full,[-5,5],[-5,5]);g.save();g.beginPath();g.rect(...full);g.clip();if(Math.abs(w[1])>1e-6)[-1,0,1].forEach(c=>a.line([-5,5].map(x=>[x,(c-w[2]-w[0]*x)/w[1]]),c?'#8fa0c8':'#fff',c?1:2));let sv=0;X.forEach((x,i)=>{if((y[i]?1:-1)*lin(w,x)<=1.001){sv++;a.dot(x[0],x[1],'#fff',7)}a.dot(x[0],x[1],COL[y[i]])});g.restore();const nm=Math.hypot(w[0],w[1]);return`Iteration ${k*20}: margin width ${nm?f(2/nm):'—'}, points on/inside margin ${sv}, accuracy ${f(100*mean(X.map((x,i)=>+((lin(w,x)>0)==y[i]))),1)}%`}}}},
tree:{t:"Decision tree depth",p:[['noise','Spread',.4,2,.1,1],['max','Maximum depth',1,8,1,6]],make(P,s){const{X,y}=blobs(120,3,P.noise,s),T=Array.from({length:P.max+1},(_,d)=>treeFit(X,y,d));return{n:P.max+1,draw(g,W,H,k){const a=plot(g,full,[-5,5],[-5,5]);a.region((u,v)=>bg(treeP(T[k],[u,v])),60);X.forEach((x,i)=>a.dot(x[0],x[1],COL[y[i]]));const root=T[k].l?`\nRoot split: ${T[k].j?'y':'x'} ≤ ${f(T[k].t,2)}`:'';return`Depth ${k}: training accuracy ${f(100*mean(X.map((x,i)=>+(treeP(T[k],x)===y[i]))),1)}%${root}`}}}},
forest:{t:"Random forest vs number of trees",p:[['noise','Spread',.5,2.5,.1,1.4],['depth','Tree depth',1,7,1,4]],make(P,s){const tr=blobs(120,3,P.noise,s),te=blobs(300,3,P.noise,s+99),N=[1,3,5,11,21,41],M=N.map(n=>forestFit(tr.X,tr.y,n,P.depth,s));return{n:N.length,draw(g,W,H,k){const a=plot(g,full,[-5,5],[-5,5]);a.region((u,v)=>bg(M[k]([u,v])),44);tr.X.forEach((x,i)=>a.dot(x[0],x[1],COL[tr.y[i]]));return`${N[k]} tree(s): test accuracy ${f(100*mean(te.X.map((x,i)=>+(M[k](x)===te.y[i]))),1)}% on 300 unseen points`}}}},
pca:{t:"Principal Component Analysis",p:[['corr','Correlation',-.95,.95,.05,.8]],make(P,s){const r=rng(s),X=Array.from({length:80},()=>{const a=gauss(r),b=gauss(r);return[a*1.5,(P.corr*a+Math.sqrt(1-P.corr**2)*b)*1.5]}),m=[0,1].map(j=>mean(X.map(x=>x[j]))),Z=X.map(x=>[x[0]-m[0],x[1]-m[1]]),C=[0,1].map(i=>[0,1].map(j=>sum(Z.map(z=>z[i]*z[j]))/79)),e=eig(C),v=e[0].vec;return{n:11,draw(g,W,H,k){const a=plot(g,[152,16,336,336],[-5,5],[-5,5]),t=k/10;a.line([[-6*v[0],-6*v[1]],[6*v[0],6*v[1]]],'#ffc24b');Z.forEach(z=>{const p=z[0]*v[0]+z[1]*v[1];a.dot(z[0]+t*(p*v[0]-z[0]),z[1]+t*(p*v[1]-z[1]),'#22e3ff',3)});return`Eigenvalues ${f(e[0].val)}, ${f(e[1].val)} | PC1 explains ${f(100*e[0].val/(e[0].val+e[1].val),1)}%\nProjection ${k*10}% complete.`}}}},
manifold:{t:"Swiss roll: MDS vs Isomap vs LLE",p:[['k','Neighbours',5,16,1,9],['noise','Noise',0,1,.1,.1]],make(P,s){const{X,t}=swiss(130,P.noise,s),E=[X.map(x=>[x[0],x[2]]),mds(pdist(X)),isomap(X,P.k),lle(X,P.k)],nm=['Original data (side view)','Classical MDS (Euclidean distances)','Isomap (geodesic distances)','LLE (local weights)'];return{n:4,draw(g,W,H,k){const e=E[k],a=plot(g,full,autoR(e.map(v=>v[0])),autoR(e.map(v=>v[1])));e.forEach((v,i)=>a.dot(v[0],v[1],`hsl(${(t[i]-4.7)*28+180},90%,60%)`));return`${nm[k]}. Colour = position along the roll.`}}}},
kmeans:{t:"k-Means clustering",p:[['k','Clusters k',2,5,1,3],['sp','Spread',.3,1.8,.1,.8],['true','True groups',2,5,1,3]],make(P,s){const{X}=blobs(150,P.true,P.sp,s),r=rng(s+7);let C=Array.from({length:P.k},()=>X[r()*150|0].slice());const frames=[];for(let t=0;t<10;t++){const L=X.map(x=>{let b=0;C.forEach((c,i)=>{if(d2(x,c)<d2(x,C[b]))b=i});return b});frames.push({C:C.map(c=>c.slice()),L,J:sum(X.map((x,i)=>d2(x,C[L[i]])))});C=C.map((c,i)=>{const m=X.filter((_,j)=>L[j]===i);return m.length?[mean(m.map(v=>v[0])),mean(m.map(v=>v[1]))]:c})}return{n:10,draw(g,W,H,k){const{C,L,J}=frames[k],a=plot(g,full,[-5,5],[-5,5]);X.forEach((x,i)=>a.dot(x[0],x[1],COL[L[i]]));C.forEach((c,i)=>{a.dot(c[0],c[1],'#fff',10);a.dot(c[0],c[1],COL[i],7)});return`Iteration ${k+1}: inertia J = ${f(J,2)}`}}}},
face:{t:"Toy face detector on a synthetic image",p:[['noise','Image noise',0,60,5,10],['th','Contrast threshold',10,90,5,35]],make(P,s){const W0=160,H0=96,r=rng(s),img=new Float64Array(W0*H0).fill(70);const rect=(x,y,w,h,v)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)img[j*W0+i]=v};const faces=[[18,20],[96,44]];faces.forEach(([x,y])=>{rect(x,y,32,32,190);rect(x+4,y+8,9,5,60);rect(x+19,y+8,9,5,60);rect(x+9,y+23,14,4,90)});rect(70,8,26,14,190);for(let i=0;i<img.length;i++)img[i]=Math.max(0,Math.min(255,img[i]+P.noise*gauss(r)));
 const II=new Float64Array((W0+1)*(H0+1));for(let y=0;y<H0;y++){let row=0;for(let x=0;x<W0;x++){row+=img[y*W0+x];II[(y+1)*(W0+1)+x+1]=II[y*(W0+1)+x+1]+row}}const m=(x,y,w,h)=>(II[(y+h)*(W0+1)+x+w]-II[y*(W0+1)+x+w]-II[(y+h)*(W0+1)+x]+II[y*(W0+1)+x])/(w*h);
 const hits=[];for(let y=0;y<=H0-32;y+=2)for(let x=0;x<=W0-32;x+=2){const eL=m(x+4,y+8,9,5),eR=m(x+19,y+8,9,5),br=m(x+14,y+8,4,5),ck=m(x+4,y+16,24,5),mo=m(x+9,y+23,14,4);const sc=Math.min(br-eL,br-eR,ck-eL,ck-eR,ck-mo);if(sc>P.th)hits.push({x,y,s:sc})}
 const keep=[];[...hits].sort((a,b)=>b.s-a.s).forEach(h=>{if(keep.every(k=>{const i=Math.max(0,32-Math.abs(h.x-k.x))*Math.max(0,32-Math.abs(h.y-k.y));return i/(2048-i)<.2}))keep.push(h)});
 return{n:3,draw(g,W,H,k){for(let y=0;y<H0;y++)for(let x=0;x<W0;x++){const v=img[y*W0+x]|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x*4,y*4,4,4)}if(k){g.lineWidth=k===1?1:3;g.strokeStyle=k===1?'#ffc24b':'#22e3ff';(k===1?hits:keep).forEach(h=>g.strokeRect(h.x*4,h.y*4,128,128))}return[`Grayscale input with 2 drawn faces and 1 distractor.`,`Sliding window: ${hits.length} windows pass all contrast tests.`,`After non-maximum suppression: ${keep.length} detection(s).`][k]+'\nHand-set rules on a synthetic image, for teaching only.'}}}},
/* simulations */
clt:{t:"Central Limit Theorem",p:[['n','Sample size n',1,50,1,5]],make(P,s){const r=rng(s),M=Array.from({length:3000},()=>{let t=0;for(let i=0;i<P.n;i++)t+=-Math.log(1-r());return t/P.n});return{n:30,draw(g,W,H,k){const sub=M.slice(0,(k+1)*100),h=Array(40).fill(0);sub.forEach(v=>{if(v<3)h[v/3*40|0]++});const mx=Math.max(...h);h.forEach((v,i)=>{g.fillStyle='#22e3ff';g.fillRect(40+i*14.6,350-v/mx*310,13,v/mx*310)});const m=mean(sub);return`${sub.length} sample means of Exp(1): mean ${f(m)}, sd ${f(Math.sqrt(mean(sub.map(v=>(v-m)**2))))} (theory ${f(1/Math.sqrt(P.n))})`}}}},
boot:{t:"Bootstrap confidence interval (Iris petal length)",p:[['B','Resamples',100,3000,100,1000]],make(P,s){const r=rng(s),x=DATA.iris.X.map(v=>v[2]),M=Array.from({length:P.B},()=>{let t=0;for(let i=0;i<150;i++)t+=x[r()*150|0];return t/150});return{n:20,draw(g,W,H,k){const sub=M.slice(0,Math.ceil(P.B*(k+1)/20)),h=Array(40).fill(0),lo=3.2,hi=4.4;sub.forEach(v=>h[Math.max(0,Math.min(39,(v-lo)/(hi-lo)*40|0))]++);const mx=Math.max(...h);h.forEach((v,i)=>{g.fillStyle='#a35bff';g.fillRect(40+i*14.6,350-v/mx*310,13,v/mx*310)});const so=[...sub].sort((a,b)=>a-b);return`${sub.length} resamples. Mean ${f(mean(sub))} cm, 95% interval [${f(so[so.length*.025|0])}, ${f(so[so.length*.975|0])}]`}}}},
monte:{t:"Monte Carlo inventory simulation (synthetic)",p:[['stock','Stock',50,600,10,300],['mu','Mean daily demand',10,100,5,55],['sd','Demand sd',1,40,1,15],['L','Lead time (days)',1,10,1,5]],make(P,s){const r=rng(s),paths=Array.from({length:2000},()=>{const p=[P.stock];for(let d=0;d<P.L;d++)p.push(p[d]-Math.max(0,P.mu+P.sd*gauss(r)));return p});return{n:P.L+1,draw(g,W,H,k){const a=plot(g,full,[0,P.L],autoR([P.stock,P.stock-P.mu*P.L-2*P.sd*P.L,0]));paths.slice(0,60).forEach(p=>a.line(p.slice(0,k+1).map((v,i)=>[i,v]),'#22e3ff44',1));a.line([[0,0],[P.L,0]],'#ff5fb0');return`Day ${k}: P(stock ≤ 0) ≈ ${f(100*mean(paths.map(p=>+(p[k]<=0))),1)}% from 2000 runs`}}}},
bv:{t:"Bias–variance simulation (kNN regression)",p:[['k','k',1,30,1,3]],make(P,s){const r=rng(s),fun=x=>Math.sin(2*Math.PI*x),sets=Array.from({length:30},()=>Array.from({length:40},()=>{const x=r();return[x,fun(x)+.35*gauss(r)]})),grid=Array.from({length:60},(_,i)=>i/59),pred=sets.map(d=>grid.map(x=>mean([...d].sort((a,b)=>Math.abs(a[0]-x)-Math.abs(b[0]-x)).slice(0,P.k).map(v=>v[1]))));const avg=grid.map((_,i)=>mean(pred.map(p=>p[i]))),b2=mean(grid.map((x,i)=>(avg[i]-fun(x))**2)),va=mean(grid.map((_,i)=>mean(pred.map(p=>(p[i]-avg[i])**2))));return{n:30,draw(g,W,H,k){const a=plot(g,full,[0,1],[-2,2]);pred.slice(0,k+1).forEach(p=>a.line(grid.map((x,i)=>[x,p[i]]),'#a35bff55',1));a.line(grid.map(x=>[x,fun(x)]),'#fff');a.line(grid.map((x,i)=>[x,avg[i]]),'#ffc24b',3);return`${k+1} training sets drawn. Over all 30: bias² ${f(b2)}, variance ${f(va)}`}}}},
/* 3D */
reg3:{t:"3D regression plane",is3d:1,p:[['a','Slope x',-1,1,.1,.5],['b','Slope z',-1,1,.1,-.3],['noise','Noise',0,.5,.05,.15]],make(P,s){const r=rng(s),D=Array.from({length:70},()=>{const x=r()*2-1,z=r()*2-1;return[x,P.a*x+P.b*z+P.noise*gauss(r),z]}),A=[0,1,2].map(()=>[0,0,0]),v=[0,0,0];D.forEach(([x,y,z])=>{const q=[x,z,1];q.forEach((a,i)=>{v[i]+=a*y;q.forEach((b,j)=>A[i][j]+=a*b)})});const w=solve(A,v),F=(x,z)=>w[0]*x+w[1]*z+w[2];return{n:2,items(k){return[...(k?surface(F,8,()=>'rgba(163,91,255,.3)'):[]),...D.map(p=>({p:[p],c:'#22e3ff',r:4}))]},info:()=>`Fitted plane: y = ${f(w[0])}x + ${f(w[1])}z + ${f(w[2])} (Next/Prev shows or hides it)`,start:1}}},
km3:{t:"3D k-means clustering",is3d:1,p:[['k','k',2,5,1,3],['sp','Spread',.05,.45,.05,.18]],make(P,s){const r=rng(s),T=[[-.6,-.5,-.4],[.6,-.2,.5],[0,.65,-.3]],X=Array.from({length:150},(_,i)=>T[i%3].map(v=>v+P.sp*gauss(r)));let C=X.slice(0,P.k).map(x=>x.slice());const fr=[];for(let t=0;t<8;t++){const L=X.map(x=>{let b=0;C.forEach((c,i)=>{if(d2(x,c)<d2(x,C[b]))b=i});return b});fr.push({C,L});C=C.map((c,i)=>{const m=X.filter((_,j)=>L[j]===i);return m.length?c.map((_,d)=>mean(m.map(v=>v[d]))):c})}return{n:8,items:k=>[...axes(),...X.map((x,i)=>({p:[x],c:COL[fr[k].L[i]]})),...fr[k].C.map(c=>({p:[c],c:'#fff',r:9}))],info:k=>`Iteration ${k+1}`}}},
pca3:{t:"3D → 2D PCA projection",is3d:1,p:[['th','Thickness',.02,.5,.02,.1]],make(P,s){const r=rng(s),X=Array.from({length:120},()=>{const a=gauss(r)*.5,b=gauss(r)*.25,c=gauss(r)*P.th*.5;return[a+c,.5*a+b,-.4*a+.8*b-c]}),m=[0,1,2].map(j=>mean(X.map(x=>x[j]))),Z=X.map(x=>x.map((v,j)=>v-m[j])),e=eig([0,1,2].map(i=>[0,1,2].map(j=>sum(Z.map(z=>z[i]*z[j]))/119)));return{n:11,items(k){const t=k/10,n=e[2].vec;return[...axes(),...Z.map((z,i)=>{const d=z[0]*n[0]+z[1]*n[1]+z[2]*n[2];return{p:[z.map((v,j)=>v-t*d*n[j])],c:COL[0]}}),...[0,1].map(j=>({p:[[0,0,0],e[j].vec.map(v=>v*Math.sqrt(e[j].val)*2)],c:COL[3-j*2],w:3}))]},info:k=>`Projection ${k*10}% | two components keep ${f(100*(e[0].val+e[1].val)/sum(e.map(x=>x.val)),1)}% of variance`}}},
nn3:{t:"Neural network: forward pass",is3d:1,p:[['x1','Input x₁',-1,1,.1,.8],['x2','Input x₂',-1,1,.1,-.4],['h','Hidden units',2,8,1,5]],make(P,s){const r=rng(s),sizes=[2,P.h,P.h,1],W=sizes.slice(1).map((n,l)=>Array.from({length:n},()=>Array.from({length:sizes[l]+1},()=>r()*3-1.5))),act=[[P.x1,P.x2]];W.forEach((L,l)=>act.push(L.map(w=>{const z=act[l].reduce((a,v,i)=>a+v*w[i],w[act[l].length]);return l===2?sig(z):Math.tanh(z)})));const pos=sizes.map((n,l)=>Array.from({length:n},(_,i)=>[l*.6-.9,(i-(n-1)/2)*.28,n>2?Math.sin(i*2.1)*.35:0]));return{n:4,items(k){const o=[];pos.slice(1).forEach((L,l)=>L.forEach((p,i)=>pos[l].forEach((q,j)=>o.push({p:[q,p],c:l<k?(W[l][i][j]>0?'rgba(34,227,255,.55)':'rgba(255,95,176,.55)'):'rgba(120,140,200,.18)'}))));pos.forEach((L,l)=>L.forEach((p,i)=>o.push({p:[p],r:8,c:l<=k?`hsl(190,90%,${25+Math.abs(act[l][i])*55}%)`:'#334'})));return o},info:k=>`Layer ${k}: ${act[k].map(v=>f(v,2)).join(', ')}\nOutput = ${f(act[3][0])} (random weights, not trained)`}}},
svm3:{t:"SVM decision surface (RBF features)",is3d:1,p:[['g','Kernel γ',.5,8,.5,3],['C','C',.1,10,.1,3]],make(P,s){const r=rng(s),X=[],y=[];for(let i=0;i<70;i++){const inner=i%2,rad=(inner?.25:.8)+.09*gauss(r),a=r()*6.283;X.push([rad*Math.cos(a),rad*Math.sin(a)]);y.push(inner)}const K=x=>X.map(z=>Math.exp(-P.g*d2(x,z))),Phi=X.map(K),w=svmFit(Phi,y,P.C,250),F=(a,b)=>Math.max(-1,Math.min(1,lin(w,K([a,b]))*.5));return{n:2,start:1,items:k=>[...surface(F,16,hue),...(k?[{p:[[-1,0,-1],[1,0,-1],[1,0,1],[-1,0,1]],c:'rgba(255,255,255,.12)'}]:[]),...X.map((x,i)=>({p:[[x[0],y[i]?.5:-.5,x[1]]],c:COL[y[i]],r:4}))],info:()=>`Height = f(x)/2. The plane f = 0 is the decision boundary. Accuracy ${f(100*mean(Phi.map((x,i)=>+((lin(w,x)>0)==y[i]))),1)}%`}}},
swiss3:{t:"Swiss-roll manifold",is3d:1,p:[['n','Points',150,900,50,500],['noise','Noise',0,1.5,.1,.2]],make(P,s){const{X,t}=swiss(P.n,P.noise,s);return{n:10,start:9,items:k=>X.slice(0,Math.ceil(X.length*(k+1)/10)).map((x,i)=>({p:[x.map(v=>v/13)],c:`hsl(${(t[i]-4.7)*28+180},90%,60%)`,r:3})),info:k=>`Showing ${(k+1)*10}% of the roll, ordered by the intrinsic coordinate.`}}},
surf3:{t:"Mathematical surface",is3d:1,p:[['fq','Frequency',.5,8,.5,4],['amp','Amplitude',.1,1,.1,.5]],make(P){return{n:20,items:k=>surface((x,z)=>P.amp*Math.cos(P.fq*Math.hypot(x,z)-k*Math.PI/10)*Math.exp(-(x*x+z*z)*.6),22,v=>hue(v*1.5)),info:k=>`y = A·cos(f·r − φ)·e^(−0.6r²), φ = ${f(k*Math.PI/10,2)}`}}}
};

/* ---------- cross-validation ---------- */
function cv(X,y,algo,opt={},scale=true){const fold=[],seen={},r=rng(5),order=y.map((_,i)=>i).sort(()=>r()-.5);order.forEach(i=>{seen[y[i]]=(seen[y[i]]||0)+1;fold[i]=seen[y[i]]%5});
 const classes=[...new Set(y)],yt=[],yp=[],acc=[];
 for(let k=0;k<5;k++){const tr=X.map((_,i)=>i).filter(i=>fold[i]!==k),te=X.map((_,i)=>i).filter(i=>fold[i]===k);let A=tr.map(i=>X[i]),B=te.map(i=>X[i]);
  if(scale){const mu=A[0].map((_,j)=>mean(A.map(a=>a[j]))),sd=mu.map((m,j)=>Math.sqrt(mean(A.map(a=>(a[j]-m)**2)))||1),z=x=>x.map((v,j)=>(v-mu[j])/sd[j]);A=A.map(z);B=B.map(z)}
  const yy=tr.map(i=>y[i]);let h;
  if(algo==='knn')h=x=>knnPred(A,yy,x,opt.k||5);else if(algo==='nb')h=nbFit(A,yy);else if(algo==='tree'){const t=treeFit(A,yy,4);h=x=>treeP(t,x)}else if(algo==='forest')h=forestFit(A,yy,25,6,11);
  else{const W=classes.map(c=>{const b=yy.map(v=>+(v===c));return algo==='logreg'?logFit(A,b,200,.5):svmFit(A,b,1,200)});h=x=>{const s=W.map(w=>lin(w,x));return classes[s.indexOf(Math.max(...s))]}}
  const p=B.map(h);acc.push(mean(p.map((v,i)=>+(v===y[te[i]]))));p.forEach((v,i)=>{yp.push(v);yt.push(y[te[i]])})}
 const F=mean(classes.map(c=>{let tp=0,fp=0,fn=0;yt.forEach((t,i)=>{if(yp[i]===c&&t===c)tp++;else if(yp[i]===c)fp++;else if(t===c)fn++});return 2*tp/(2*tp+fp+fn||1)}));
 return{acc:mean(acc),sd:Math.sqrt(mean(acc.map(a=>(a-mean(acc))**2))),f1:F}}

/* ---------- lab widget ---------- */
function Lab(host,id){const D=DEMOS[id];if(host._stop)host._stop();host.innerHTML='';
 const P={},box=el('div',{className:'card'}),ctl=el('div',{className:'ctl'}),row=el('div',{className:'row'}),c=el('canvas',{className:'viz'+(D.is3d?' d3':''),width:640,height:380}),out=el('div',{className:'out'});
 c.setAttribute('role','img');c.setAttribute('aria-label',D.t);const g=c.getContext('2d'),cam={yaw:.6,pitch:.45,zoom:1};
 let seed=3,step=0,m,timer=null;const inputs=[];
 D.p.forEach(([k,label,min,max,st,def])=>{P[k]=def;const l=el('label',{},`${label}: <b>${def}</b>`),i=el('input',{type:'range',min,max,step:st});i.value=def;i.dataset.k=k;i.oninput=()=>{P[k]=+i.value;l.querySelector('b').textContent=i.value;build();draw()};l.append(i);ctl.append(l);inputs.push({k,i,def,b:l.querySelector('b')})});
 function build(){try{m=D.make(P,seed);step=Math.min(step,m.n-1)}catch(e){console.error(e);out.textContent='This setting could not be computed. Press Reset.'}}
 function draw(){g.clearRect(0,0,c.width,c.height);if(D.is3d){scene(g,640,380,cam,m.items(step));out.textContent=`Step ${step+1}/${m.n}. ${m.info(step)}`}else out.textContent=`Step ${step+1}/${m.n}. `+m.draw(g,640,380,step)}
 const stop=()=>{clearInterval(timer);timer=null};host._stop=stop;
 const play=()=>{stop();if(step>=m.n-1)step=0;draw();timer=setInterval(()=>{if(!c.isConnected||step>=m.n-1)return stop();step++;draw()},m.n>25?180:600)};
 const btn=(t,fn,cls='')=>{const b=el('button',{type:'button',className:'btn '+cls},t);b.onclick=fn;row.append(b)};
 btn('◀ Previous Step',()=>{stop();step=Math.max(0,step-1);draw()});btn('▶ Play',play);btn('❚❚ Pause',stop);btn('Next Step ▶',()=>{stop();step=Math.min(m.n-1,step+1);draw()});
 btn('Reset',()=>{stop();seed=3;step=0;inputs.forEach(x=>{P[x.k]=x.def;x.i.value=x.def;x.b.textContent=x.def});Object.assign(cam,{yaw:.6,pitch:.45,zoom:1});build();step=m.start||0;draw()});
 btn('Run Simulation',()=>{seed=seed*31%100003+1;step=0;build();play()},'solid');
 if(D.is3d){btn('Zoom +',()=>{cam.zoom=Math.min(3,cam.zoom*1.2);draw()});btn('Zoom −',()=>{cam.zoom=Math.max(.4,cam.zoom/1.2);draw()});btn('Rotate',()=>{cam.yaw+=.4;draw()});
  let last=null;c.onpointerdown=e=>{last=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};c.onpointerup=c.onpointercancel=()=>last=null;c.onpointermove=e=>{if(!last)return;cam.yaw+=(e.clientX-last[0])*.01;cam.pitch=Math.max(-1.4,Math.min(1.4,cam.pitch+(e.clientY-last[1])*.01));last=[e.clientX,e.clientY];draw()};
  c.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();cam.zoom=Math.max(.4,Math.min(3,cam.zoom*(e.deltaY<0?1.1:.9)));draw()},{passive:false})}
 box.append(el('h3',{},D.t),c,row,ctl,out);host.append(box);build();step=m.start||0;draw();
 return{set(o){stop();for(const k in o){const x=inputs.find(v=>v.k===k);P[k]=o[k];x.i.value=o[k];x.b.textContent=o[k]}step=0;build();step=m.n-1;draw()},read:()=>out.textContent.replace(/^Step \d+\/\d+\. /,''),last(){step=m.n-1;draw()},canvas:c}}

const save=(name,text,type='text/plain')=>{const a=el('a',{href:URL.createObjectURL(new Blob([text],{type})),download:name});document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)};
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const table=(head,rows)=>`<table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ext=(url,label,cls='')=>`<a class="btn ${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const safe=(name,fn)=>{try{fn()}catch(e){console.error(name,e)}};

/* topics */
safe('topics',()=>{
 const show=(i,panel,tab)=>{const t=TOPICS[i];[...tab.parentNode.children].forEach(b=>b.classList.toggle('on',b===tab));
  if(panel._lab&&panel._lab._stop)panel._lab._stop();
  panel.innerHTML=`<div class="two"><div class="card"><h3>${i+1}. ${t.n}</h3><h4>Definition</h4><p>${t.def}</p><h4>Why it is used</h4><p>${t.why}</p><h4>How it works</h4><p>${t.how}</p><h4>Applications</h4><p>${t.where}</p><h4>Mathematical formulation</h4><div class="math">${esc(t.m)}</div><h4>Step by step</h4><ol>${t.s.split('|').map(x=>`<li>${x}</li>`).join('')}</ol><h4>Worked numerical example</h4><p>${t.ex}</p></div>
  <div style="min-width:0"><div class="lab"></div><div class="card" style="margin-top:18px"><h4>Python implementation</h4><pre>${esc(t.py)}</pre><button type="button" class="btn copy">Copy code</button><h4>Advantages</h4><p>${t.pro}</p><h4>Limitations</h4><p>${t.con}</p><h4>Evaluation metrics</h4><p>${t.met}</p><h4>Assessment questions</h4>${t.q.map(q=>`<details><summary>${q[0]}</summary>${q[1]}</details>`).join('')}</div></div></div>`;
  panel._lab=panel.querySelector('.lab');Lab(panel._lab,t.d);panel.querySelector('.copy').onclick=e=>copy(t.py,e.target)};
 [0,1,2,3].forEach(g=>{const tabs=$(`[data-tabs="${g}"]`),panel=$(`[data-panel="${g}"]`);TOPICS.forEach((t,i)=>{if(t.g!==g)return;const b=el('button',{type:'button',className:'btn'},`${i+1}. ${t.n}`);b.onclick=()=>show(i,panel,b);tabs.append(b)});const first=TOPICS.findIndex(t=>t.g===g);safe('panel'+g,()=>show(first,panel,tabs.firstChild))});
});
function copy(text,btn){const done=m=>{const o=btn.textContent;btn.textContent=m;setTimeout(()=>btn.textContent=o,1500)};const fallback=()=>{const a=el('textarea',{value:text});document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();done(ok?'Copied':'Select the text and copy')};navigator.clipboard?navigator.clipboard.writeText(text).then(()=>done('Copied'),fallback):fallback()}

/* lab navigation */
['Foundations:foundations','Data Lab:datalab','Supervised:supervised','Unsupervised:unsupervised','3D Gallery:gallery','Animations:animation','Simulations:simulation','What-If:whatif','Compare:compare','Applications:applications','Artifacts:artifacts','Python:python','Datasets:datasets','Assessment:assessment','Semester Project:semester','References:references'].forEach(s=>{const[t,id]=s.split(':');$('#labnav').append(el('a',{className:'btn',href:'#'+id},t))});

/* 3D gallery (built when near the screen) */
const lazy=(node,fn)=>{if(!('IntersectionObserver'in window))return safe('lazy',fn);const o=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){o.disconnect();safe('lazy',fn)}},{rootMargin:'600px'});o.observe(node)};
['reg3','km3','pca3','nn3','svm3','swiss3','surf3'].forEach(id=>{const h=el('div',{id:'demo-'+id});h.style.minHeight='420px';$('#g3d').append(h);lazy(h,()=>Lab(h,id))});

function picker(tabs,host,ids){ids.forEach((id,i)=>{const b=el('button',{type:'button',className:'btn'},DEMOS[id].t);b.onclick=()=>{[...tabs.children].forEach(x=>x.classList.toggle('on',x===b));Lab(host,id)};tabs.append(b)});lazy(host,()=>{if(!host.children.length)tabs.firstChild.click()})}
picker($('#animtabs'),$('#animlab'),['gd','knn','linreg','logreg','svm','tree','forest','kmeans','pca','manifold','face']);
picker($('#simtabs'),$('#simlab'),['monte','clt','boot','bv','cv','wrangle','linreg','kmeans','forest','svm']);

/* what-if */
[["What if the learning rate is too large?",'gd',{lr:.1},{lr:1.05}],
["What if k = 1 in kNN?",'knn',{k:15},{k:1}],
["What if the noise grows in regression?",'linreg',{noise:.5},{noise:4}],
["What if the classes overlap more?",'logreg',{sp:.5},{sp:2.5}],
["What if C is very small in SVM?",'svm',{C:5},{C:.05}],
["What if the tree is only one level deep?",'tree',{max:6},{max:1}],
["What if k-means uses too few clusters?",'kmeans',{k:3},{k:2}],
["What if features become uncorrelated?",'pca',{corr:.95},{corr:0}],
["What if the polynomial degree is 9?",'cv',{deg:3},{deg:9}],
["What if demand becomes more volatile?",'monte',{sd:5},{sd:40}],
["What if lead time doubles?",'monte',{L:4},{L:8}],
["What if the image is very noisy?",'face',{noise:5},{noise:60}]].forEach(([q,id,a,b])=>{const btn=el('button',{type:'button',className:'btn'},q);btn.onclick=()=>{[...$('#wi').children].forEach(x=>x.classList.toggle('on',x===btn));const h=$('#wilab'),L=Lab(h,id);L.set(a);const before=L.read();L.set(b);const show=o=>Object.entries(o).map(([k,v])=>`${DEMOS[id].p.find(p=>p[0]===k)[1]} = ${v}`).join(', ');h.prepend(el('div',{className:'out'},`<b>Before</b> (${show(a)}): ${esc(before)}\n<b>After</b> (${show(b)}): ${esc(L.read())}`))};$('#wi').append(btn)});

/* comparison */
let report='';
function compare(){const key=$('#cds').value,d=DATA[key],k=+$('#ck').value,out=$('#cmpout');out.textContent='Computing 5-fold cross-validation…';
 setTimeout(()=>{safe('compare',()=>{const R=[['kNN (k='+k+')','knn'],['Gaussian Naive Bayes','nb'],['Logistic Regression','logreg'],['Linear SVM','svm'],['Decision Tree (depth 4)','tree'],['Random Forest (25 trees)','forest']].map(([n,a])=>({n,...cv(d.X,d.y,a,{k})})).sort((a,b)=>b.acc-a.acc);
  out.innerHTML=table(['Model','Accuracy (mean ± sd)','Macro F1'],R.map(r=>[r.n,f(r.acc*100,1)+'% ± '+f(r.sd*100,1),f(r.f1)]))+`<p>Highest accuracy here: <b>${R[0].n}</b>. Differences within about one sd are not conclusive.</p>`;
  report=`Model comparison: ${d.name}\nSource: ${d.src}\nStratified 5-fold CV\n\n`+R.map(r=>`${r.n}: accuracy ${f(r.acc*100,2)}% (sd ${f(r.sd*100,2)}), macro F1 ${f(r.f1)}`).join('\n')})},30)}
$('#cmpbtn').onclick=compare;$('#cds').onchange=compare;$('#ck').oninput=e=>$('#ckv').textContent=e.target.value;
$('#cmpdl').onclick=()=>{if(!report){compare();setTimeout(()=>$('#cmpdl').click(),600);return}save('model-comparison.txt',report)};
lazy($('#compare'),compare);

/* applications, datasets, python */
[['Healthcare','Tumour classification with logistic regression and SVM.','cancer'],['Food science','Identifying wine cultivars from chemistry.','wine'],['Botany','Species recognition from flower measurements.','iris']].forEach(([t,d,k])=>{const c=el('div',{className:'card'},`<h3>${t}</h3><p>${d}</p><div class="row"><a class="btn" href="#compare">Run this experiment</a></div>`);c.querySelector('a').onclick=()=>{$('#cds').value=k;compare()};$('#apps-ml').append(c)});
[['Supply chain','Stock-out risk for beverage distribution.','#projects'],['Security and cameras','Face detection pipeline.','#unsupervised'],['Marketing','Customer segmentation with k-means.','#unsupervised']].forEach(([t,d,h])=>$('#apps-ml').append(el('div',{className:'card'},`<h3>${t}</h3><p>${d}</p><div class="row"><a class="btn" href="${h}">Open</a></div>`)));
Object.entries(DATA).forEach(([k,d])=>{const n=d.classes.length,c=el('div',{className:'card'},`<h3>${d.name}</h3><p><b>Real dataset.</b> ${d.src}. ${d.X.length} rows, ${d.cols.length} features, ${n} classes (${d.classes.join(', ')}).</p><details><summary>Columns and first rows</summary><div class="scroll">${table(d.cols.concat('class'),d.X.slice(0,4).map((r,i)=>r.concat(d.classes[d.y[i]])))}</div></details><div class="row"><button type="button" class="btn">Download CSV</button></div>`);c.querySelector('button').onclick=()=>save(k+'.csv',[d.cols.concat('class').join(','),...d.X.map((r,i)=>r.concat(d.classes[d.y[i]]).join(','))].join('\n'),'text/csv');$('#dsl').append(c)});
TOPICS.forEach((t,i)=>{const d=el('details',{},`<summary>${i+1}. ${t.n}</summary><pre>${esc(t.py)}</pre><button type="button" class="btn">Copy code</button>`);d.querySelector('button').onclick=e=>copy(t.py,e.target);$('#pylist').append(d)});
$('#dlpy').onclick=()=>save('math461_examples.py',TOPICS.map((t,i)=>`# ===== ${i+1}. ${t.n} =====\n${t.py}\n`).join('\n'));
$('#dlsheet').onclick=()=>save('math461_study_sheet.txt',TOPICS.map((t,i)=>`${i+1}. ${t.n}\n${t.def}\n${t.m}\nExample: ${t.ex}\n`).join('\n'));

/* artifacts */
function calc(){const v=id=>+$('#'+id).value||0;
 const[tp,fp,fn,tn]=['tp','fp','fn','tn'].map(v),d=(a,b)=>b?f(a/b):'undefined';$('#cmres').textContent=`Accuracy ${d(tp+tn,tp+fp+fn+tn)}\nPrecision ${d(tp,tp+fp)}\nRecall ${d(tp,tp+fn)}\nF1 ${d(2*tp,2*tp+fp+fn)}`;
 const e=eig([[v('ma'),v('mb')],[v('mb'),v('md')]]);$('#eigres').textContent=e.map((x,i)=>`λ${i+1} = ${f(x.val)}, v = (${x.vec.map(n=>f(n)).join(', ')})`).join('\n');
 const p=s=>s.split(',').map(Number),x=p($('#vx').value),y=p($('#vy').value);if(x.length!==y.length||[...x,...y].some(Number.isNaN))$('#dres').textContent='Enter two comma-separated vectors of equal length.';else{const nx=Math.hypot(...x),ny=Math.hypot(...y),dot=sum(x.map((a,i)=>a*y[i]));$('#dres').textContent=`Euclidean ${f(Math.sqrt(d2(x,y)))}\nManhattan ${f(sum(x.map((a,i)=>Math.abs(a-y[i]))))}\nCosine similarity ${nx&&ny?f(dot/nx/ny):'undefined (zero vector)'}`}
 const need=v('rq1')*v('rq2')+v('rq3');$('#rqres').textContent=`Required = ${need}\nRecommended reorder = ${Math.max(0,need-v('rq4'))} cases`}
$('#artifacts').addEventListener('input',calc);calc();

/* quiz */
let qz=[],qrep='';
function startQuiz(){const r=rng(Date.now()&65535);qz=TOPICS.flatMap(t=>t.q.map(q=>({t:t.n,q:q[0],a:q[1],o:q.slice(1).sort(()=>r()-.5)})));
 $('#quiz').innerHTML=qz.map((q,i)=>`<fieldset style="border:0;margin:14px 0"><legend><b>${i+1}. ${q.q}</b> <span class="tag">${q.t}</span></legend>${q.o.map((o,j)=>`<label style="display:block"><input type="radio" name="q${i}" value="${j}"> ${o}</label>`).join('')}<div class="fb" id="fb${i}"></div></fieldset>`).join('')+'<button type="button" class="btn solid" id="qsubmit2">Submit Quiz</button>';
 $('#qsubmit2').onclick=submitQuiz;['qsubmit','qreset'].forEach(i=>$('#'+i).hidden=false);$('#qres').hidden=true;$('#qdl').hidden=true}
function submitQuiz(){let score=0,ans=0;const lines=qz.map((q,i)=>{const c=document.querySelector(`input[name=q${i}]:checked`),u=c?q.o[+c.value]:'(not answered)',ok=u===q.a;score+=ok;ans+=!!c;$('#fb'+i).innerHTML=ok?'<span style="color:#b6ff5c">✔ Correct</span>':`<span style="color:#ff5fb0">✘ Correct answer: ${q.a}</span>`;return`${i+1}. ${q.q}\n   Your answer: ${u}\n   Correct: ${q.a}`});
 const msg=`Score: ${score}/${qz.length} (${f(100*score/qz.length,1)}%). Answered ${ans}.`;$('#qres').hidden=false;$('#qres').textContent=msg;$('#qdl').hidden=false;qrep='MATH 461 quiz report\n'+msg+'\n\n'+lines.join('\n');$('#qres').scrollIntoView({block:'center'})}
$('#qstart').onclick=startQuiz;$('#qsubmit').onclick=submitQuiz;$('#qdl').onclick=()=>save('quiz-report.txt',qrep);
$('#qreset').onclick=()=>{$('#quiz').innerHTML='';['qsubmit','qreset','qdl','qres'].forEach(i=>$('#'+i).hidden=true)};

/* projects, apps, skills */
const card=(icon,title,desc,tags,url,label)=>`<div class="card"><h3>${icon} ${title}</h3><p>${desc}</p><p>${tags.split(',').map(t=>`<span class="tag">${t}</span>`).join('')}</p><div class="row">${ext(url,label,'solid')}${label==='Visit Project'?ext(url,'Open in New Tab'):''}</div></div>`;
$('#pcards').innerHTML=[['🥗','FoodSave AI','An AI-powered food sustainability platform designed to reduce food waste through food freshness analysis, recipe suggestions, expiry tracking, waste prediction and food donation management.','AI,Sustainability,Web','https://aimankhakwani456-alt.github.io/FoodSave-AI/'],
['📉','NEXUS.RISK: Supply Chain Disruption and Financial Loss Simulator','An advanced financial risk simulator that explores transportation delays, food deterioration, market-price uncertainty and potential financial losses using Monte Carlo simulations, stochastic processes and risk analysis.','Monte Carlo,Stochastic processes,Risk','https://aimankhakwani456-alt.github.io/Supply-Chain-Disruption-and-Financial-Loss-Simulator-/'],
['🌙','NightQuiz','An interactive online quiz platform offering timed tests, multiple-choice questions, instant scoring, answer reviews and learning progress tracking.','Quiz,JavaScript,Education','https://aimankhakwani456-alt.github.io/Aiman-/'],
['🪪','Personal Portfolio Website','A personal portfolio presenting academic background, technical interests, software development skills, projects and professional achievements.','HTML,CSS,JavaScript','https://aimankhakwani456-alt.github.io/Aiman-Iqbal-/']].map(a=>card(...a,'Visit Project')).join('');
$('#appcards').innerHTML=[['📚','StudyHub','A student learning platform featuring study notes, free PDF books, MCQ quizzes, study timetables and academic progress tracking.','Learning,Quizzes','https://studyhub-fawn-phi.vercel.app/'],
['🧠','Smart Study App','A digital study application designed to support students with organized learning resources and study-related tools.','Streamlit,Study tools','https://smart-study-app-mkmcjtsebykjnouyglxszo.streamlit.app/'],
['🤖','AI Study Assistant','An AI-powered educational assistant designed to help students understand academic topics, prepare notes, summarize information and improve their learning experience.','AI,Automation','https://ai-study-assistant-a5d77a.zapier.app']].map(a=>card(...a,'Launch Application')).join('');
[['∑','Machine Learning','19 laboratory topics'],['∫','Mathematical Modelling','Foundations and simulations'],['▦','Data Analysis','Data Laboratory and dataset repository'],['Py','Python','Python and Scikit-learn Laboratory'],['SK','Scikit-learn','Code examples for the lab topics'],['AI','Artificial Intelligence','Educational applications and assistant'],['< >','HTML','The structure of this portfolio'],['{ }','CSS','The neon glass design'],['JS','JavaScript','Every live experiment on this page'],['⑂','GitHub','Project repositories and hosting'],['St','Streamlit','Smart Study App'],['◔','Data Visualization','2D and 3D canvases'],['⚙','Workflow Automation','AI Study Assistant on Zapier']].forEach(([i,n,u],k)=>{const b=el('button',{type:'button',className:'btn card skill'},`<b>${i}</b>${n}`);b.style.animationDelay=(-k*.5)+'s';b.onclick=()=>$('#skillout').textContent=`${n}: ${u}.`;$('#skillgrid').append(b)});
$('#ccopy').onclick=()=>{const t=$('#cmsg').value.trim();if(!t){$('#cstat').textContent='Please write a message first.';return}window.open('https://pk.linkedin.com/in/muskan-aslam-0b3385437','_blank','noopener');copy(t,$('#ccopy'));$('#cstat').textContent='LinkedIn opened in a new tab. Paste your message there.'};

/* chatbot */
const FAQ=[[/(my|your|aiman).*(ml project|semester)|ml project|semester project|stock/,"The semester project is the Stock-Out Prediction System for the beverage industry (case study: Pepsi distribution in Multan). It asks: will a SKU at a location run out within the next few days? The demo uses synthetic data. See the My Projects section."],
[/educational|application|studyhub|study/,"Three educational applications: StudyHub, Smart Study App and AI Study Assistant. Open them in the AI Applications section."],
[/project/,"Projects: 1) Stock-Out Prediction System, 2) FoodSave AI, 3) NEXUS.RISK simulator, 4) NightQuiz, 5) Personal Portfolio Website."],
[/who|aiman|profile|about|roll|university|instructor|semester|degree/,"Aiman Iqbal (BSM-23-38), BS Mathematics, 7th semester, CASPAM, Bahauddin Zakariya University, Multan. Course: MATH 461 Machine Learning, instructor Dr. Imran Javaid, Fall 2026."],
[/contact|github|linkedin/,"Use the Contact section for GitHub and LinkedIn buttons."],
[/^(hi|hello|hey|salam|assalam)/,"Wa-alaikum-assalam / Hello! Ask me about Machine Learning, mathematics, Python or Aiman’s projects."]];
const KEYS=[/what is (machine learning|ml)\b|introduction/,/math|gradient|eigen|calculus|probab/,/represent|(?<!support )vector|one.?hot|distance/,/scikit|sklearn|python|pipeline/,/scrap|acquisi/,/wrangl|preprocess|missing|outlier/,/feature eng|\blags?\b/,/validat|overfit|cross|training/,/knn|neighbou?r/,/naive|bayes/,/linear reg/,/logistic/,/svm|support vector/,/decision tree/,/random forest/,/pca|principal/,/manifold|isomap|\blle\b|mds/,/k.?means|cluster/,/face/];
function answer(q){const s=q.toLowerCase().trim();let i=-1;const spec=KEYS.findIndex(r=>r.test(s));
 for(const[r,a]of FAQ.slice(0,1))if(r.test(s))return a;
 if(spec>=0){const t=TOPICS[spec];if(/python|code|sklearn|scikit/.test(s))return`${t.n} in Python:\n${t.py}`;return`${t.n}: ${t.def}\n\nHow: ${t.how}\n\nFormula: ${t.m}\n\nExample: ${t.ex}`}
 for(const[r,a]of FAQ)if(r.test(s))return a;
 return"I am an FAQ assistant, so I only know this site’s topics. Try: kNN, SVM, PCA, linear regression, “show my projects” or “educational applications”."}
function say(t,who){const m=el('div',{className:'msg '+who});m.textContent=t;$('#log').append(m);$('#log').scrollTop=1e9;return m}
function ask(q){if(!q.trim())return;say(q,'me');const w=say('Typing…','bot');setTimeout(()=>{w.textContent=answer(q);$('#log').scrollTop=w.offsetTop-$('#log').offsetTop},500)}
const chat=o=>{$('#chat').classList.toggle('open',o);$('#fab').setAttribute('aria-expanded',o);if(o)setTimeout(()=>$('#cin').focus(),100)};
$('#fab').onclick=()=>chat(!$('#chat').classList.contains('open'));$('#chatx').onclick=()=>chat(false);addEventListener('keydown',e=>{if(e.key==='Escape')chat(false)});
$('#cform').onsubmit=e=>{e.preventDefault();ask($('#cin').value);$('#cin').value=''};
['What is Machine Learning?','Explain kNN.','Explain Linear Regression.','What is PCA?','Tell me about my ML project.','Show my projects.'].forEach(q=>{const b=el('button',{type:'button',className:'btn'},q);b.onclick=()=>ask(q);$('#quick').append(b)});
say('Hello! I am AIMAN AI, a scientific FAQ assistant. Ask a question or tap one below.','bot');

/* navigation, hero, background */
$('#burger').onclick=()=>$('#menu').classList.toggle('open');$('#menu').onclick=()=>$('#menu').classList.remove('open');
'MACHINE LEARNING,MATHEMATICS,ARTIFICIAL INTELLIGENCE,NEURAL NETWORKS,DATA SCIENCE,ALGORITHMS,PREDICTION,INNOVATION,SCIENTIFIC COMPUTING,INTELLIGENCE'.split(',').forEach((w,i)=>{const e=el('i',{},w);e.style.animationDelay=(-i*.37)+'s';$('#words').append(e)});
['∇L(w)','P(A|B)','Av = λv','σ(z) = 1/(1+e⁻ᶻ)','‖w‖²','Σ (yᵢ−ŷᵢ)²','∫ f(x)dx','argmin'].forEach((t,i)=>{const e=el('span',{},t);e.style.cssText=`left:${(i*37+6)%90}%;top:${(i*53+8)%88}%;animation-delay:${-i}s`;$('#formulas').append(e)});
safe('hero',()=>{const c=$('#hero3d'),g=c.getContext('2d'),sizes=[4,6,6,3],pos=sizes.map((n,l)=>Array.from({length:n},(_,i)=>{const a=i/n*6.283+l*.5;return[l*.62-.93,Math.sin(a)*(n>3?.75:.45),Math.cos(a)*(n>3?.75:.45)]})),cam={yaw:.5,pitch:.25,zoom:1.05};let t=0,drag=null,visible=true;
 const frame=()=>{g.clearRect(0,0,640,640);const items=[];pos.slice(1).forEach((L,l)=>L.forEach((p,i)=>pos[l].forEach((q,j)=>{items.push({p:[q,p],c:'rgba(90,150,255,.25)'});if((i+j+l)%3===0){const u=(t*.6+(i*7+j*3)*.13+l*.33)%1;items.push({p:[q.map((v,k)=>v+(p[k]-v)*u)],c:'#fff',r:2.5})}})));pos.forEach((L,l)=>L.forEach(p=>items.push({p:[p],c:['#22e3ff','#3b82ff','#a35bff','#c3cbe0'][l],r:11})));scene(g,640,640,cam,items)};
 c.onpointerdown=e=>{drag=e.clientX;c.setPointerCapture(e.pointerId)};c.onpointerup=c.onpointercancel=()=>drag=null;c.onpointermove=e=>{if(drag!==null){cam.yaw+=(e.clientX-drag)*.01;drag=e.clientX;frame()}};
 if('IntersectionObserver'in window)new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(c);
 frame();if(!RM){const loop=()=>{if(visible){t+=.016;if(drag===null)cam.yaw+=.004;frame()}requestAnimationFrame(loop)};loop()}});
safe('particles',()=>{const c=$('#bg'),g=c.getContext('2d'),r=rng(9);let P=[];const size=()=>{c.width=innerWidth;c.height=innerHeight;P=Array.from({length:Math.min(70,innerWidth/18|0)},()=>[r()*c.width,r()*c.height,r()*.3-.15,r()*.3-.15])};
 const draw=()=>{g.clearRect(0,0,c.width,c.height);P.forEach((p,i)=>{p[0]=(p[0]+p[2]+c.width)%c.width;p[1]=(p[1]+p[3]+c.height)%c.height;g.fillStyle='#7fd8ff88';g.fillRect(p[0],p[1],2,2);for(let j=i+1;j<P.length;j++){const q=P[j],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<110){g.strokeStyle=`rgba(90,150,255,${(1-d/110)*.22})`;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()}}})};
 addEventListener('resize',()=>{size();draw()});size();draw();if(!RM){const loop=()=>{draw();requestAnimationFrame(loop)};loop()}});

const PY="# Stock-out prediction starter. ALL DATA IS SYNTHETIC.\n# pip install numpy pandas scikit-learn lightgbm shap\nimport numpy as np, pandas as pd, lightgbm as lgb, shap\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import TimeSeriesSplit\nfrom sklearn.metrics import average_precision_score, recall_score, f1_score, confusion_matrix\n\nrng = np.random.default_rng(42)\nrows = []\nfor day in range(1095):                      # 3 synthetic years\n    temp = 29 + 11*np.sin(2*np.pi*(day-100)/365) + rng.normal(0, 2)\n    ramadan = int(day % 354 < 30)\n    weekend = int(day % 7 >= 5)\n    for sku in range(5):\n        demand = (40 + 10*sku)*(1 + .015*(temp-30) + .2*ramadan + .1*weekend)\n        lead = int(rng.integers(2, 7))\n        safety = .8*demand\n        stock = safety + demand*lead*rng.uniform(.8, 2.0)\n        incoming = demand*lead*rng.uniform(0, .25)\n        sales = demand*rng.normal(1, .12)     # recent sales, known today\n        future = demand*lead*rng.normal(1, .2)  # NOT a feature (leakage)\n        rows.append([day, sku, sales, stock, safety, lead, temp, incoming,\n                     ramadan, weekend, int(stock + incoming - future < safety)])\ndf = pd.DataFrame(rows, columns=\"day sku sales stock safety lead temp incoming ramadan weekend y\".split())\ndf[\"cover\"] = (df.stock + df.incoming - df.safety) / (df.sales*df.lead)\nX, y = df.drop(columns=[\"y\", \"day\"]), df.y\ndays = df.day.unique()\n\nfor fold, (tr, te) in enumerate(TimeSeriesSplit(n_splits=4).split(days), 1):\n    a, b = df.day.isin(days[tr]), df.day.isin(days[te])   # walk-forward\n    base = LogisticRegression(max_iter=5000, class_weight=\"balanced\").fit(X[a], y[a])\n    model = lgb.LGBMClassifier(n_estimators=150, learning_rate=.05, num_leaves=15,\n                               class_weight=\"balanced\", verbose=-1).fit(X[a], y[a])\n    for name, m in [(\"Logistic\", base), (\"LightGBM\", model)]:\n        p = m.predict_proba(X[b])[:, 1]\n        print(fold, name, \"PR-AUC\", round(average_precision_score(y[b], p), 3),\n              \"Recall\", round(recall_score(y[b], p > .5), 3),\n              \"F1\", round(f1_score(y[b], p > .5), 3))\n    print(confusion_matrix(y[b], model.predict(X[b])))\n\nexplainer = shap.TreeExplainer(model)\nvalues = explainer.shap_values(X[b].iloc[:200])\nvalues = values[1] if isinstance(values, list) else values\nprint(pd.Series(np.abs(values).mean(0), index=X.columns).sort_values(ascending=False))\n";
/* ---------- Stock-out project (all data synthetic) ---------- */
safe('stock',()=>{
const info=[['1. Problem framing','<p><i>“Will SKU X at depot/outlet Y hit zero (or below safety stock) within the next N days?”</i></p><ul><li>Granularity: SKU × location × day</li><li>Horizon: 3 to 7 days, enough time to replenish</li><li>Depot level is easier (more data); retail outlet level is harder and more valuable</li><li>Lost sales in peak heat versus cash and returnable bottles tied up in over-stock</li></ul>'],
['2. Data attributes',table(['Group','Attributes'],[['Sales and demand','Daily sales, lags t−1/t−7/t−14, rolling mean and std (7/14/30)'],['Inventory and supply','Opening/closing stock, safety stock, reorder point, days of cover, open orders, lead time, fill rate, past stock-outs'],['Product','SKU, brand (Pepsi, 7UP, Mirinda), 250ml–2.25L, glass or PET, shelf life, bottle/crate availability'],['Location','Outlet type, area/route, visit frequency, cooler availability'],['Weather','Temperature, humidity, heat waves'],['Calendar','Weekday, month, holidays, Ramadan, Eid, Muharram, wedding season, PSL matches'],['Commercial','Price changes, promotions, competitor activity'],['Logistics','Trucks, route delays, fuel price, strikes, road closures, load-shedding']])],
['3. Preprocessing and data quality','<ul><li>At least 2–3 years of daily data</li><li>Flag censored demand: sales at zero stock understate demand</li><li>Convert pack sizes to physical cases</li><li>Forward-fill stock, flag missing sales</li><li>Fix negative stock, duplicates, timestamps</li><li>Avoid leakage (emergency orders, lost-sales entries, actual future weather), personal data, raw IDs as numbers, constant or free-text fields</li></ul>'],
['4. Feature engineering','<ul><li>Lags and rolling statistics</li><li>Stock cover = (stock + incoming − safety) / expected lead-time demand</li><li>Calendar and weather flags</li><li>Hierarchy: SKU → brand → depot → region, with fallback for new SKUs</li></ul>'],
['5. Algorithms',table(['Role','Algorithm'],[['Baseline','Moving average, Logistic Regression'],['Main model','LightGBM / XGBoost / CatBoost classifier'],['Demand forecasting','LightGBM quantile loss, Prophet / SARIMAX'],['Intermittent demand','Croston / TSB'],['Advanced (large data only)','TFT, LSTM, DeepAR'],['Alternative','Survival analysis (Cox, Random Survival Forest)']])+'<p>Stock-outs are rare (about 2–10% of records): use class weights or SMOTE.</p>'],
['6. Evaluation, explanation and pipeline','<ul><li>PR-AUC, recall at fixed precision, F1, confusion matrix; MAPE/WAPE/RMSE for demand</li><li>Walk-forward validation, never random splits</li><li>Business: stock-outs avoided, lost sales, service level, carrying cost</li><li>SHAP shows what drives each risk score</li><li>Pipeline: collection → cleaning → features → baseline → LightGBM → time-series CV → threshold tuning → SHAP → dashboard</li></ul>'],
['7. Results interpretation','<p>Scores below describe only how well each model recovers the rules of the synthetic generator. A higher PR-AUC means better ranking of risky cases. The threshold trades missed stock-outs against false alarms, so it should be set from business costs.</p>'],
['8. Limitations','<ul><li>No real company data; nothing here is validated in the field</li><li>The browser uses logistic regression and a small boosted-stump model written in JavaScript. LightGBM and tree SHAP are in the Python script.</li><li>Synthetic patterns are far simpler than real demand</li></ul>']];
$('#so-info').innerHTML=info.map(([t,h])=>`<details><summary><b>${t}</b></summary><div class="scroll">${h}</div></details>`).join('');

const F=[['sales','Daily sales (recent average, cases)',5,150,1,60],['open','Opening stock',0,900,5,380],['safety','Safety stock',0,200,5,60],['lead','Lead time (days)',1,10,1,4],['temp','Temperature (°C)',5,50,1,36],['demand','Forecast demand per day',5,150,1,65],['incoming','Incoming supply',0,500,5,40]];
const expected=o=>(o.sales+o.demand)/2*o.lead*Math.max(.5,1+.012*(o.temp-30));
const feats=o=>{const E=expected(o),m=Math.max(-2,Math.min(3,(o.open+o.incoming-o.safety-E)/E));return[m*3,(o.lead-4)/3,(o.temp-30)/10,(o.safety-60)/60]};
const r=rng(21),data=[];
for(let i=0;i<1600;i++){const temp=29+11*Math.sin(2*Math.PI*(i/1600*3))+2*gauss(r),demand=Math.max(10,60+1.2*(temp-30)+12*gauss(r)),o={sales:Math.max(5,demand+7*gauss(r)),demand,temp,lead:2+(r()*5|0),safety:30+(r()*100|0)};
 const E=expected(o);o.open=o.safety+E*(.75+r()*1.1);o.incoming=E*r()*.3;const use=E*(1+.2*gauss(r));o.y=+(o.open+o.incoming-use<o.safety);data.push(o)}

/* gradient boosting with depth-1 trees on log loss */
function gbm(X,y,rounds=60,lr=.3){const p=mean(y),b=Math.log(p/(1-p)),Fx=X.map(()=>b),stumps=[],p_=X[0].length,
 cuts=Array.from({length:p_},(_,j)=>{const s=X.map(x=>x[j]).sort((a,c)=>a-c);return[...Array(19)].map((_,q)=>s[(q+1)*s.length/20|0])});
 for(let t=0;t<rounds;t++){const g=y.map((v,i)=>v-sig(Fx[i])),h=Fx.map(v=>sig(v)*(1-sig(v)));let best=null;
  for(let j=0;j<p_;j++)for(const c of cuts[j]){let gl=0,hl=0,gr=0,hr=0;for(let i=0;i<X.length;i++){if(X[i][j]<=c){gl+=g[i];hl+=h[i]}else{gr+=g[i];hr+=h[i]}}const gain=gl*gl/(hl+1)+gr*gr/(hr+1);if(!best||gain>best.gain)best={gain,j,c,l:gl/(hl+1),r:gr/(hr+1)}}
  stumps.push(best);X.forEach((x,i)=>Fx[i]+=lr*(x[best.j]<=best.c?best.l:best.r))}
 return x=>sig(stumps.reduce((s,k)=>s+lr*(x[k.j]<=k.c?k.l:k.r),b))}

const X=data.map(feats),Y=data.map(d=>d.y),W=logFit(X,Y,1200,.5),risk=o=>logP(W,feats(o));
/* walk-forward: 4 expanding folds */
const names=['Moving-average baseline','Logistic Regression','Boosted stumps (LightGBM-style)'],pooled=[[],[],[]],truth=[];
for(let k=0;k<4;k++){const end=800+k*200,w=logFit(X.slice(0,end),Y.slice(0,end),500,.5),m=gbm(X.slice(0,end),Y.slice(0,end));
 for(let i=end;i<end+200;i++){const o=data[i];truth.push(Y[i]);pooled[0].push(sig(-8*(o.open+o.incoming-o.safety-o.sales*o.lead)/(o.sales*o.lead)));pooled[1].push(logP(w,X[i]));pooled[2].push(m(X[i]))}}
const curve=s=>{const o=s.map((v,i)=>[v,truth[i]]).sort((a,b)=>b[0]-a[0]),P=sum(truth);let tp=0,ap=0,pr=[],r60=0;o.forEach(([,t],i)=>{tp+=t;const prec=tp/(i+1),rec=tp/P;if(t)ap+=prec/P;pr.push([rec,prec]);if(prec>=.6)r60=Math.max(r60,rec)});return{ap,pr,r60}};
const curves=pooled.map(curve);
const conf=(s,t)=>{let tp=0,fp=0,fn=0,tn=0;s.forEach((v,i)=>{const p=v>=t;if(p&&truth[i])tp++;else if(p)fp++;else if(truth[i])fn++;else tn++});return{tp,fp,fn,tn,prec:tp/(tp+fp||1),rec:tp/(tp+fn||1),f1:2*tp/(2*tp+fp+fn||1),cost:5*fn+fp}};

/* demand forecast: least squares on lagged synthetic daily series */
const q=rng(77),ser=[],tm=[];for(let t=0;t<730;t++){const T=29+11*Math.sin(2*Math.PI*(t-100)/365)+2*gauss(q);tm.push(T);ser.push(40+.9*(T-20)+(t%7>4?9:0)+6*gauss(q))}
const row=t=>[1,ser[t-7],mean(ser.slice(t-7,t)),tm[t-1],+(t%7>4)],A=[0,1,2,3,4].map(()=>Array(5).fill(0)),b=Array(5).fill(0);
for(let t=7;t<600;t++){const x=row(t);x.forEach((a,i)=>{b[i]+=a*ser[t];x.forEach((c,j)=>A[i][j]+=a*c)})}
const fw=solve(A,b),res=[];for(let t=600;t<730;t++)res.push(ser[t]-sum(row(t).map((v,i)=>v*fw[i])));
const sres=[...res].sort((a,b)=>a-b),qlo=sres[res.length*.1|0],qhi=sres[res.length*.9|0],wape=sum(res.map(Math.abs))/sum(ser.slice(600)),mape=mean(res.map((e,i)=>Math.abs(e)/ser[600+i])),rmse=Math.sqrt(mean(res.map(e=>e*e)));

function evaluate(){const t=+$('#th').value;$('#thv').textContent=t.toFixed(2);const R=pooled.map(s=>conf(s,t)),m=R[2];
 let bt=.05,bc=1/0;for(let v=.05;v<.96;v+=.05){const c=conf(pooled[2],v).cost;if(c<bc){bc=c;bt=v}}
 $('#so-eval').innerHTML=table(['Model','PR-AUC','Precision','Recall','F1','Recall @ precision ≥ 0.6'],R.map((c,i)=>[names[i],f(curves[i].ap),f(c.prec),f(c.rec),f(c.f1),f(curves[i].r60)]))+`<h4>Confusion matrix (boosted stumps)</h4>`+table(['','Predicted stock-out','Predicted no stock-out'],[['Actual stock-out',m.tp,m.fn],['Actual no stock-out',m.fp,m.tn]])+`<p>Stock-out share: ${f(100*mean(truth),1)}% of 800 walk-forward test rows. Cost (5 per miss, 1 per false alarm): ${m.cost}. Lowest-cost threshold on these rows: ${f(bt,2)}.</p><h4>Demand forecast (synthetic series)</h4><p>MAPE ${f(mape*100,1)}% · WAPE ${f(wape*100,1)}% · RMSE ${f(rmse,2)} · 80% interval = forecast ${f(qlo,1)} / +${f(qhi,1)}</p>`;
 const c=$('#so-pr'),g=c.getContext('2d');g.clearRect(0,0,640,360);const a=plot(g,[40,16,584,316],[0,1],[0,1]);curves.forEach((v,i)=>{a.line(v.pr,COL[i]);g.fillStyle=COL[i];g.font='13px system-ui';g.fillText(names[i],56,270+i*18)});g.fillStyle='#fff';g.fillText('Precision vs recall',480,32)}
$('#th').oninput=evaluate;evaluate();

const O={},inputs=[];F.forEach(([k,label,min,max,step,def])=>{O[k]=def;const l=el('label',{},`${label}: <b>${def}</b>`),i=el('input',{type:'range',min,max,step});i.value=def;i.dataset.k=k;i.oninput=()=>{O[k]=+i.value;l.querySelector('b').textContent=i.value;calcRisk()};l.append(i);$('#so-ctl').append(l);inputs.push({k,i,def,b:l.querySelector('b')})});
const base=data.filter((_,i)=>i%25===0);
function shap(o){const k=F.length,keys=F.map(v=>v[0]),val=[];for(let m=0;m<1<<k;m++)val[m]=mean(base.map(b=>{const z={};keys.forEach((n,j)=>z[n]=m>>j&1?o[n]:b[n]);return risk(z)}));
 const fac=[1,1,2,6,24,120,720,5040];return{base:val[0],phi:keys.map((_,j)=>{let s=0;for(let m=0;m<1<<k;m++){if(m>>j&1)continue;let n=0;for(let x=m;x;x>>=1)n+=x&1;s+=fac[n]*fac[k-n-1]/fac[k]*(val[m|1<<j]-val[m])}return s})}}
let report='';
function calcRisk(){const p=risk(O),E=expected(O),left=O.open+O.incoming-E,reorder=Math.max(0,Math.ceil(E+O.safety-O.open-O.incoming)),S=shap(O),level=p>=.6?'HIGH':p>=.3?'MEDIUM':'LOW',top=S.phi.map((v,i)=>[v,F[i][1]]).sort((a,b)=>Math.abs(b[0])-Math.abs(a[0])).slice(0,2);
 const text=`Illustrative stock-out risk: ${f(p*100,1)}% (${level})\nExpected use over lead time: ${f(E,0)} cases\nProjected stock: ${f(left,0)} vs safety ${O.safety}\nDays of cover: ${f((O.open+O.incoming)/(E/O.lead),1)}\nSuggested reorder: ${reorder} cases\nMain drivers: ${top.map(t=>`${t[1]} ${t[0]>0?'raises':'lowers'} risk by ${f(Math.abs(t[0])*100,1)} points`).join('; ')}\nSynthetic demonstration model (logistic regression).`;
 $('#so-out').textContent=text;report='STOCK-OUT DEMONSTRATION REPORT (SYNTHETIC DATA)\n\n'+F.map(v=>`${v[1]}: ${O[v[0]]}`).join('\n')+'\n\n'+text;
 const c=$('#so-shap'),g=c.getContext('2d');g.clearRect(0,0,640,340);const mx=Math.max(.05,...S.phi.map(Math.abs));g.font='13px system-ui';S.phi.forEach((v,i)=>{const y=14+i*42,w=v/mx*170;g.fillStyle='#c3cbe0';g.fillText(F[i][1],8,y+18);g.fillStyle=v>0?'#ff5fb0':'#22e3ff';g.fillRect(440,y,w,24);g.fillStyle='#fff';g.fillText((v>0?'+':'')+f(v*100,1),590,y+17)});g.fillStyle='#8fa0c8';g.fillText(`Base risk ${f(S.base*100,1)}%. Pink raises, cyan lowers (percentage points).`,8,330)}
function list(){const s=rng(seed),skus=['Pepsi 250ml','Pepsi 1.5L','7UP 500ml','7UP 2.25L','Mirinda 250ml','Mirinda 1L'];const rows=skus.map(n=>{const demand=30+s()*80|0,lead=2+(s()*5|0),o={sales:demand*(.9+.2*s())|0,demand,lead,temp:O.temp,safety:50,open:demand*lead*(.6+s())|0,incoming:s()*100|0};const fc=demand*lead;return[n,risk(o),`${f(fc+qlo*lead,0)}–${f(fc+qhi*lead,0)}`,Math.max(0,Math.ceil(expected(o)+o.safety-o.open-o.incoming))]}).sort((a,b)=>b[1]-a[1]);
 $('#so-list').innerHTML=table(['Synthetic SKU','Stock-out probability','Lead-time demand interval','Reorder (cases)'],rows.map(r=>[r[0],f(r[1]*100,1)+'%',r[2],r[3]]))}
let seed=4;
$('#so-run').onclick=()=>{seed++;const s=rng(seed*13);inputs.forEach(x=>{const d=F.find(v=>v[0]===x.k),v=Math.round((d[2]+(d[3]-d[2])*(.15+.7*s()))/d[4])*d[4];O[x.k]=v;x.i.value=v;x.b.textContent=v});calcRisk();list()};
$('#so-reset').onclick=()=>{seed=4;inputs.forEach(x=>{O[x.k]=x.def;x.i.value=x.def;x.b.textContent=x.def});$('#th').value=.5;evaluate();calcRisk();list()};
$('#so-dl').onclick=()=>save('stockout-report.txt',report);
$('#so-py').textContent=PY;$('#so-pydl').onclick=()=>save('stockout_pipeline.py',PY);
$('#sotab').onclick=()=>window.open(location.href.split('#')[0]+'#projects','_blank');
calcRisk();list()});
addEventListener('load',()=>$('#loader').classList.add('done'));setTimeout(()=>$('#loader').classList.add('done'),2500);$('#loader').classList.add('done');
