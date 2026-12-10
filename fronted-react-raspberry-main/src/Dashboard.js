import React, { useState } from "react";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Card,
  CardContent,
  Grid,
  Paper,
  Chip,
  TablePagination,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormGroup,
  FormControlLabel,
  Checkbox,
  RadioGroup,
  Radio,
  Snackbar,
  Alert
} from "@mui/material";


import MenuIcon from "@mui/icons-material/Menu";
import RefreshIcon from "@mui/icons-material/Refresh";

import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  Legend,
} from "recharts";

function Dashboard() {
  const API_URL = "https://backend-flask-raspberry.onrender.com/api/v1";

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  // Modal del cuestionario
  const [openQuestionnaire, setOpenQuestionnaire] = useState(false);

  // Formulario del cuestionario
  const [form, setForm] = useState({
  tiempo_uso_perifericos: 0,

  // A1
  espacio_insuficiente_piernas: 0,
  silla_altura_no_regulable: 0,
  a1_ninguno: 0,

  // A2
  silla_profundidad_no_regulable: 0,
  a2_ninguno: 0,

  // A3
  reposabrazos_bordes_duros: 0,
  reposabrazos_demasiado_anchos: 0,
  a3_ninguno: 0,

  // A4
  reposabrazos_no_regulables: 0,
  hombros_encogidos_superficie_alta: 0,
  respaldo_no_regulable: 0,
  a4_ninguno: 0,

  // B1
  sujecion_cuello_hombro: 0,
  telefono_sin_manos_libres: 0,
  b1_ninguno: 0,

  // B2
  distancia_mayor_75cm: 0,
  giro_cuello: 0,
  pantalla_sin_portadocumentos: 0,
  pantalla_con_reflejos: 0,
  b2_ninguno: 0,

  // C1
  raton_pequeno_pinza: 0,
  raton_teclado_diferentes_alturas: 0,
  raton_reposamunecas_duro: 0,
  c1_ninguno: 0,

  // C2
  teclado_elevado_hombros_encogidos: 0,
  alcance_cabeza: 0,
  teclado_bandeja_no_ajustable: 0,
  c2_ninguno: 0
});

const exclusiones = {
  A1: ["espacio_insuficiente_piernas", "silla_altura_no_regulable", "a1_ninguno"],
  A2: ["silla_profundidad_no_regulable", "a2_ninguno"],
  A3: ["reposabrazos_bordes_duros", "reposabrazos_demasiado_anchos", "a3_ninguno"],
  A4: ["reposabrazos_no_regulables", "hombros_encogidos_superficie_alta", "respaldo_no_regulable", "a4_ninguno"],
  B1: ["sujecion_cuello_hombro", "telefono_sin_manos_libres", "b1_ninguno"],
  B2: [
    "distancia_mayor_75cm",
    "giro_cuello",
    "pantalla_sin_portadocumentos",
    "pantalla_con_reflejos",
    "b2_ninguno"
  ],
  C1: ["raton_pequeno_pinza", "raton_teclado_diferentes_alturas", "raton_reposamunecas_duro", "c1_ninguno"],
  C2: [
    "teclado_elevado_hombros_encogidos",
    "alcance_cabeza",
    "teclado_bandeja_no_ajustable",
    "c2_ninguno"
  ]
};

// Obtiene el grupo al que pertenece un campo
const getGroup = (field) =>
  Object.keys(exclusiones).find((g) => exclusiones[g].includes(field));


// alert de éxito
const [alertOpen, setAlertOpen] = useState(false);

  const [imagenSeleccionada, setImagenSeleccionada] = useState(null);

  // Paginación
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const cargarMediciones = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/mediciones`);
      const json = await response.json();
      setData(json);
    } catch (error) {
      console.error("Error al obtener datos:", error);
    }
    setLoading(false);
  };
  const handleCheckbox = (name) => (e) => {
    const checked = e.target.checked ? 1 : 0;
    const group = getGroup(name);

    const newForm = { ...form, [name]: checked };

    if (!group) {
      setForm(newForm);
      return;
    }

    const opciones = exclusiones[group];

    // Si marcó "ninguno"
    if (name.includes("ninguno") && checked === 1) {
      opciones.forEach((campo) => {
        if (campo !== name) newForm[campo] = 0;
      });
    }

    // Si marcó cualquier otra opción → desmarcar "ninguno"
    if (!name.includes("ninguno") && checked === 1) {
      const ningunoCampo = opciones.find((c) => c.includes("ninguno"));
      if (ningunoCampo) newForm[ningunoCampo] = 0;
    }

    setForm(newForm);
  };


  const handleRadio = (name) => (e) => {
    setForm({ ...form, [name]: parseInt(e.target.value) });
  };

  const guardarConfiguracion = async () => {
    try {
      await fetch(`${API_URL}/configuracion_puesto`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      setOpenQuestionnaire(false);
      setAlertOpen(true);
    } catch (error) {
      console.log("Error guardando config:", error);
    }
  };

  // KPIs
  const totalMediciones = data.length;
  const totalRiesgos = data.filter((d) => d.riesgo_detectado).length;
  const porcentajeRiesgos = totalMediciones
    ? ((totalRiesgos / totalMediciones) * 100).toFixed(2)
    : 0;

  const dataRiesgo = data
    .filter((d) => d.riesgo_detectado)
    .map((d) => ({ timestamp: d.timestamp, score_rosa: d.score_rosa }));

  const dataNoRiesgo = data
    .filter((d) => !d.riesgo_detectado)
    .map((d) => ({ timestamp: d.timestamp, score_rosa: d.score_rosa }));

  return (
    <Box sx={{ display: "flex", height: "100vh", bgcolor: "#f4f5f7" }}>
      {/* NAVBAR */}
      <AppBar position="fixed" elevation={0}>
        <Toolbar>
          <IconButton color="inherit" sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>

          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Dashboard de Postura - Lili Monitor
          </Typography>

          <Button
            color="inherit"
            sx={{ mr: 2 }}
            onClick={() => setOpenQuestionnaire(true)}
          >
            Cuestionario ROSA
          </Button>


          <Button
            color="inherit"
            onClick={cargarMediciones}
            startIcon={<RefreshIcon />}
            disabled={loading}
          >
            {loading ? "Cargando..." : "Cargar mediciones"}
          </Button>
        </Toolbar>
      </AppBar>

      <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
        {/* KPIs */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6">Total Mediciones</Typography>
                <Typography variant="h4">{totalMediciones}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6">Riesgos Detectados</Typography>
                <Typography variant="h4">{totalRiesgos}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6">Porcentaje de Riesgos</Typography>
                <Typography variant="h4">{porcentajeRiesgos}%</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* TABLA */}
        {data.length > 0 && (
          <Paper sx={{ p: 2, mt: 4 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Datos recibidos
            </Typography>

            <table
  style={{
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "14px",
  }}
>
  <thead>
    <tr>
      {Object.keys(data[0]).map((k) => (
        <th
          key={k}
          style={{
            padding: "8px",
            backgroundColor: "#1976d2",
            color: "white",
          }}
        >
          {k}
        </th>
      ))}
      <th
        style={{
          padding: "8px",
          backgroundColor: "#1976d2",
          color: "white",
        }}
      >
        Ver Imagen
      </th>
    </tr>
  </thead>

  <tbody>
    {data
      .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
      .map((row, i) => (
        <tr key={i}>
          {Object.entries(row).map(([key, val], j) => (
            <td
              key={j}
              style={{
                padding: "8px",
                borderBottom: "1px solid #ddd",
                textAlign: "center",
              }}
            >
              {key === "riesgo_detectado" ? (
                <Chip
                  label={val ? "Riesgo" : "OK"}
                  color={val ? "error" : "success"}
                  size="small"
                />
              ) : key === "notificacion_enviada" ? (
                val ? "Sí" : "No"
              ) : key === "imagen_url" ? (
                val ? "✔️" : "—"
              ) : (
                val
              )}
            </td>
          ))}

          {/* BOTÓN VER IMAGEN */}
          <td
            style={{
              padding: "8px",
              borderBottom: "1px solid #ddd",
              textAlign: "center",
            }}
          >
            {row.imagen_url ? (
              <Button
                size="small"
                variant="contained"
                onClick={() => setImagenSeleccionada(row.imagen_url)}
              >
                Ver
              </Button>
            ) : (
              "—"
            )}
          </td>
        </tr>
      ))}
  </tbody>
</table>


            <TablePagination
              component="div"
              count={data.length}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              rowsPerPageOptions={[5, 10, 25]}
              labelRowsPerPage="Filas por página:"
            />
            {imagenSeleccionada && (
    <Paper sx={{ p: 3, mt: 4 }}>
      <Typography variant="h6">Imagen seleccionada</Typography>

      <img
        src={imagenSeleccionada}
        alt="Medición"
        style={{
          width: "100%",
          maxWidth: "450px",
          marginTop: "15px",
          borderRadius: "8px",
          border: "2px solid #ddd",
        }}
      />
    </Paper>
)}

          </Paper>
        )}

        {/* IMAGEN SELECCIONADA */}
        {imagenSeleccionada && (
          <Paper sx={{ p: 3, mt: 4 }}>
            <Typography variant="h6">Imagen seleccionada</Typography>
            <img
              src={imagenSeleccionada}
              alt="medición"
              style={{
                width: "100%",
                maxWidth: "450px",
                marginTop: "15px",
                borderRadius: "8px",
                border: "2px solid #ddd",
              }}
            />
          </Paper>
        )}

        {/* GRÁFICO LINEAL */}
        {data.length > 0 && (
          <Paper sx={{ p: 2, mt: 4 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Score ROSA
            </Typography>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="timestamp" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="score_rosa" stroke="#1976d2" />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        )}

        {/* SCATTER CHART */}
        {data.length > 0 && (
          <Paper sx={{ p: 2, mt: 4, mb: 4 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Distribución Score ROSA
            </Typography>

            <ResponsiveContainer width="100%" height={350}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="timestamp" type="category" />
                <YAxis dataKey="score_rosa" />
                <Tooltip />
                <Legend />

                <Scatter name="Riesgo" data={dataRiesgo} fill="red" />
                <Scatter name="Sin Riesgo" data={dataNoRiesgo} fill="green" />
              </ScatterChart>
            </ResponsiveContainer>
          </Paper>
        )}
      </Box>
      {/* MODAL CUESTIONARIO */}
      <Dialog open={openQuestionnaire} onClose={() => setOpenQuestionnaire(false)} maxWidth="md" fullWidth>
  <DialogTitle>Cuestionario ROSA</DialogTitle>
  <DialogContent dividers>

    {/* TIEMPO DE USO */}
    <Typography variant="h6">Tiempo de uso diario</Typography>
    <RadioGroup
      value={form.tiempo_uso_perifericos}
      onChange={handleRadio("tiempo_uso_perifericos")}
    >
      <FormControlLabel value={1} control={<Radio />} label="Uso +1 hora o +4 horas al día (+1)" />
      <FormControlLabel value={-1} control={<Radio />} label="Uso <30 min o <1h diaria (-1)" />
      <FormControlLabel value={0} control={<Radio />} label="Ninguno" />
    </RadioGroup>

    <br />

    {/* ========================== A - SILLA ========================== */}
    <Typography variant="h6">A - Silla de trabajo</Typography>

        {/* ------ A1 ------ */}
        <Typography variant="subtitle1">A-1</Typography>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox
                checked={form.espacio_insuficiente_piernas === 1}
                disabled={form.a1_ninguno === 1}
                onChange={handleCheckbox("espacio_insuficiente_piernas")}
              />
            }
            label="Espacio insuficiente para las piernas (+1)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.silla_altura_no_regulable === 1}
                disabled={form.a1_ninguno === 1}
                onChange={handleCheckbox("silla_altura_no_regulable")}
              />
            }
            label="Altura no regulable (+1)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.a1_ninguno === 1}
                onChange={handleCheckbox("a1_ninguno")}
              />
            }
            label="Ninguno"
          />
        </FormGroup>


        {/* ------ A2 ------ */}
        <Typography variant="subtitle1">A-2</Typography>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox
                checked={form.silla_profundidad_no_regulable === 1}
                disabled={form.a2_ninguno === 1}
                onChange={handleCheckbox("silla_profundidad_no_regulable")}
              />
            }
            label="Profundidad no regulable (+1)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.a2_ninguno === 1}
                onChange={handleCheckbox("a2_ninguno")}
              />
            }
            label="Ninguno"
          />
        </FormGroup>


        {/* ------ A3 ------ */}
        <Typography variant="subtitle1">A-3</Typography>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox
                checked={form.reposabrazos_bordes_duros === 1}
                disabled={form.a3_ninguno === 1}
                onChange={handleCheckbox("reposabrazos_bordes_duros")}
              />
            }
            label="Bordes duros (+1)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.reposabrazos_demasiado_anchos === 1}
                disabled={form.a3_ninguno === 1}
                onChange={handleCheckbox("reposabrazos_demasiado_anchos")}
              />
            }
            label="Demasiado anchos (+1)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.a3_ninguno === 1}
                onChange={handleCheckbox("a3_ninguno")}
              />
            }
            label="Ninguno"
          />
        </FormGroup>

        {/* ------ A4 ------ */}
        <Typography variant="subtitle1">A-4</Typography>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox
                checked={form.reposabrazos_no_regulables === 1}
                disabled={form.a4_ninguno === 1}
                onChange={handleCheckbox("reposabrazos_no_regulables")}
              />
            }
            label="Reposabrazos no regulables (+1)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.hombros_encogidos_superficie_alta === 1}
                disabled={form.a4_ninguno === 1}
                onChange={handleCheckbox("hombros_encogidos_superficie_alta")}
              />
            }
            label="Superficie alta (hombros encogidos) (+1)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.respaldo_no_regulable === 1}
                disabled={form.a4_ninguno === 1}
                onChange={handleCheckbox("respaldo_no_regulable")}
              />
            }
            label="Respaldo no regulable (+1)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.a4_ninguno === 1}
                onChange={handleCheckbox("a4_ninguno")}
              />
            }
            label="Ninguno"
          />
        </FormGroup>

        <br />

        {/* ========================== B - TELÉFONO Y PANTALLA ========================== */}
        <Typography variant="h6">B - Teléfono y pantalla</Typography>

        {/* B1 */}
        <Typography variant="subtitle1">B-1</Typography>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox
                checked={form.sujecion_cuello_hombro === 1}
                disabled={form.b1_ninguno === 1}
                onChange={handleCheckbox("sujecion_cuello_hombro")}
              />
            }
            label="Sujeción cuello/hombro (+2)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.telefono_sin_manos_libres === 1}
                disabled={form.b1_ninguno === 1}
                onChange={handleCheckbox("telefono_sin_manos_libres")}
              />
            }
            label="Sin manos libres (+1)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.b1_ninguno === 1}
                onChange={handleCheckbox("b1_ninguno")}
              />
            }
            label="Ninguno"
          />
        </FormGroup>

        {/* B2 */}
        <Typography variant="subtitle1">B-2</Typography>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox
                checked={form.distancia_mayor_75cm === 1}
                disabled={form.b2_ninguno === 1}
                onChange={handleCheckbox("distancia_mayor_75cm")}
              />
            }
            label="Distancia >75 cm (+1)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.giro_cuello === 1}
                disabled={form.b2_ninguno === 1}
                onChange={handleCheckbox("giro_cuello")}
              />
            }
            label="Giro de cuello (+1)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.pantalla_sin_portadocumentos === 1}
                disabled={form.b2_ninguno === 1}
                onChange={handleCheckbox("pantalla_sin_portadocumentos")}
              />
            }
            label="Sin portadocumentos (+1)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.pantalla_con_reflejos === 1}
                disabled={form.b2_ninguno === 1}
                onChange={handleCheckbox("pantalla_con_reflejos")}
              />
            }
            label="Pantalla con reflejos (+1)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.b2_ninguno === 1}
                onChange={handleCheckbox("b2_ninguno")}
              />
            }
            label="Ninguno"
          />
        </FormGroup>

        <br />

        {/* ========================== C - RATÓN Y TECLADO ========================== */}
        <Typography variant="h6">C - Ratón y teclado</Typography>

        {/* C1 */}
        <Typography variant="subtitle1">C-1</Typography>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox
                checked={form.raton_pequeno_pinza === 1}
                disabled={form.c1_ninguno === 1}
                onChange={handleCheckbox("raton_pequeno_pinza")}
              />
            }
            label="Ratón pequeño (pinza) (+1)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.raton_teclado_diferentes_alturas === 1}
                disabled={form.c1_ninguno === 1}
                onChange={handleCheckbox("raton_teclado_diferentes_alturas")}
              />
            }
            label="Ratón y teclado a altura distinta (+2)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.raton_reposamunecas_duro === 1}
                disabled={form.c1_ninguno === 1}
                onChange={handleCheckbox("raton_reposamunecas_duro")}
              />
            }
            label="Reposamuñecas duro (+1)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.c1_ninguno === 1}
                onChange={handleCheckbox("c1_ninguno")}
              />
            }
            label="Ninguno"
          />
        </FormGroup>

        {/* C2 */}
        <Typography variant="subtitle1">C-2</Typography>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox
                checked={form.teclado_elevado_hombros_encogidos === 1}
                disabled={form.c2_ninguno === 1}
                onChange={handleCheckbox("teclado_elevado_hombros_encogidos")}
              />
            }
            label="Teclado elevado (hombros encogidos) (+1)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.alcance_cabeza === 1}
                disabled={form.c2_ninguno === 1}
                onChange={handleCheckbox("alcance_cabeza")}
              />
            }
            label="Alcance por encima de la cabeza (+1)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.teclado_bandeja_no_ajustable === 1}
                disabled={form.c2_ninguno === 1}
                onChange={handleCheckbox("teclado_bandeja_no_ajustable")}
              />
            }
            label="Bandeja no ajustable (+1)"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={form.c2_ninguno === 1}
                onChange={handleCheckbox("c2_ninguno")}
              />
            }
            label="Ninguno"
          />
        </FormGroup>
      </DialogContent>

      <DialogActions>
        <Button onClick={() => setOpenQuestionnaire(false)}>Cancelar</Button>
        <Button variant="contained" onClick={guardarConfiguracion}>Guardar</Button>
      </DialogActions>
    </Dialog>


      {/* ALERTA */}
      <Snackbar open={alertOpen} autoHideDuration={3000} onClose={() => setAlertOpen(false)}>
        <Alert severity="success" variant="filled">
          Configuración guardada correctamente
        </Alert>
      </Snackbar>

    </Box>
  );
}

export default Dashboard;
