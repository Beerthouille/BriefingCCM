<span class="hljs-meta">connect_error) {
    <span class="hljs-keyword">die</span>(<span class="hljs-title function_ invoke__">json_encode</span>([<span class="hljs-string">'error'</span> => <span class="hljs-string">'Erreur de connexion à la base de données'</span>]));
}

<span class="hljs-comment">// Récupération des données JSON</span>
<span class="hljs-variable">$json_data</span> = <span class="hljs-title function_ invoke__">file_get_contents</span>(<span class="hljs-string">'php://input'</span>);
<span class="hljs-variable">$data</span> = <span class="hljs-title function_ invoke__">json_decode</span>(<span class="hljs-variable">$json_data</span>);

<span class="hljs-keyword">if</span> (!<span class="hljs-variable">$data</span>) {
    <span class="hljs-keyword">die</span>(<span class="hljs-title function_ invoke__">json_encode</span>([<span class="hljs-string">'error'</span> => <span class="hljs-string">'Données invalides'</span>]));
}

<span class="hljs-comment">// Génération d'un token unique</span>
<span class="hljs-function"><span class="hljs-keyword">function</span> <span class="hljs-title">generateToken</span>(<span class="hljs-params"><span class="hljs-variable">$length</span> = <span class="hljs-number">8</span></span>) </span>{
    <span class="hljs-variable">$characters</span> = <span class="hljs-string">'23456789ABCDEFGHJKLMNPQRSTUVWXYZ'</span>;
    <span class="hljs-variable">$token</span> = <span class="hljs-string">''</span>;
    <span class="hljs-keyword">for</span> (<span class="hljs-variable">$i</span> = <span class="hljs-number">0</span>; <span class="hljs-variable">$i</span> < <span class="hljs-variable">$length</span>; <span class="hljs-variable">$i</span>++) {
        <span class="hljs-variable">$token</span> .= <span class="hljs-variable">$characters</span>[<span class="hljs-title function_ invoke__">rand</span>(<span class="hljs-number">0</span>, <span class="hljs-title function_ invoke__">strlen</span>(<span class="hljs-variable">$characters</span>) - <span class="hljs-number">1</span>)];
    }
    <span class="hljs-keyword">return</span> <span class="hljs-variable">$token</span>;
}

<span class="hljs-comment">// Génération et vérification de l'unicité du token</span>
<span class="hljs-keyword">do</span> {
    <span class="hljs-variable">$token</span> = <span class="hljs-title function_ invoke__">generateToken</span>();
    <span class="hljs-variable">$check</span> = <span class="hljs-variable">$db</span>-><span class="hljs-title function_ invoke__">query</span>(<span class="hljs-string">"SELECT id FROM briefings WHERE token = '<span class="hljs-subst">$token</span>'"</span>);
} <span class="hljs-keyword">while</span> (<span class="hljs-variable">$check</span>->num_rows > <span class="hljs-number">0</span>);

<span class="hljs-comment">// Préparation et exécution de la requête</span>
<span class="hljs-variable">$stmt</span> = <span class="hljs-variable">$db</span>-><span class="hljs-title function_ invoke__">prepare</span>(<span class="hljs-string">"INSERT INTO briefings (token, data) VALUES (?, ?)"</span>);
<span class="hljs-variable">$json_string</span> = <span class="hljs-title function_ invoke__">json_encode</span>(<span class="hljs-variable">$data</span>);
<span class="hljs-variable">$stmt</span>-><span class="hljs-title function_ invoke__">bind_param</span>(<span class="hljs-string">"ss"</span>, <span class="hljs-variable">$token</span>, <span class="hljs-variable">$json_string</span>);

<span class="hljs-keyword">if</span> (<span class="hljs-variable">$stmt</span>-><span class="hljs-title function_ invoke__">execute</span>()) {
    <span class="hljs-keyword">echo</span> <span class="hljs-title function_ invoke__">json_encode</span>([<span class="hljs-string">'success'</span> => <span class="hljs-literal">true</span>, <span class="hljs-string">'token'</span> => <span class="hljs-variable">$token</span>]);
} <span class="hljs-keyword">else</span> {
    <span class="hljs-keyword">echo</span> <span class="hljs-title function_ invoke__">json_encode</span>([<span class="hljs-string">'error'</span> => <span class="hljs-string">'Erreur lors de la sauvegarde'</span>]);
}

<span class="hljs-variable">$stmt</span>-><span class="hljs-title function_ invoke__">close</span>();
<span class="hljs-variable">$db</span>-><span class="hljs-title function_ invoke__">close</span>();
<span class="hljs-meta">?></span>