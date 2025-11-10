export interface Prestamo {
    id_prestamo:    number;
    id_asociado:    number;
    valor_prestamo: string;
    fecha_inicio:   Date;
    cuotas:         null | string;
    interes:        string;
    descripcion:    string;
    estado:         string;
    fecha_creacion: Date;
    id_persona:     number;
    AsociPersona:   AsociPersona;
    AsociAbonos:    AsociAbono[];
}

export interface AsociAbono {
    id_abono:       number;
    id_prestamo:    number;
    valor_abono:    string;
    descripcion:    string;
    fecha_registro: Date;
    estado:         string;
    id_persona:     number;
    id_tipo_abono:  null;
}

export interface AsociPersona {
    id_persona:   number;
    GenerPersona: GenerPersona;
}

export interface GenerPersona {
    nombre_completo:    string;
    id_persona:         number;
    num_identificacion: string;
    primer_nombre:      string;
    segundo_nombre:     null;
    primer_apellido:    string;
    segundo_apellido:   null;
    fecha_nacimiento:   Date;
    estado:             string;
}
