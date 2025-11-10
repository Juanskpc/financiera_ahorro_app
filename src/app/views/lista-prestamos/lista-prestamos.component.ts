import { Component, OnInit, signal } from '@angular/core';
import { PanelModule } from 'primeng/panel';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { DatePipe, DecimalPipe, NgIf } from '@angular/common';
import { TagModule } from 'primeng/tag';
import { MensajeService } from '../../core/services/mensaje.service';
import { ListadoPrestamosService } from '../../core/services/listado-prestamo.service';
import { firstValueFrom } from 'rxjs';
import { Prestamo } from '../../interfaces/prestamo.interface';
import { TooltipModule } from 'primeng/tooltip';

@Component({
    selector: 'app-lista-prestamos',
    imports: [
        PanelModule,
        TableModule,
        DecimalPipe,
        DatePipe,
        TagModule,
        NgIf,
        TooltipModule
    ],
    templateUrl: './lista-prestamos.component.html',
    styleUrl: './lista-prestamos.component.scss'
})
export class ListaPrestamosComponent implements OnInit {

    /**
     * Mostrar/ocultar modal para nuevo prestamo
     */
    mostrarNuevoPrestamo = signal(false);

    /**
     * Formulario para prestamos
     */
    frmPrestamo!: FormGroup;

    /**
     * Objeto que previsualiza el prestamo
     */
    objPrePrestamo = signal<PrePrestamo>({
        interes: 0,
        valorCapital: 0,
        totalPagar: 0
    });

    /**
     * Bandera para saber si se procesó el formulario
     */
    submitted = signal(false);

    /**
     * Lista de prestamos
     */
    lstPrestamos = signal<Prestamo[]>([])

    /**
     * Bandera para mostrar modal de los datos del prestamo
     */
    mostrarDatosPrestamo = signal<boolean>(false);

    /**
     * Formulario reactivo para el diligenciar abonos
     */
    frmAbono!: FormGroup;


    constructor(
        private serviceListaPrestamo: ListadoPrestamosService,
        private serviceMensaje: MensajeService,
        private fb: FormBuilder
    ) {

    }

    async ngOnInit() {
        try {
            console.log('init is runing!')
            this.frmAbono = this.fb.group({
                valor_abono: ['', Validators.required],
                descripcion: ['', [Validators.required, Validators.maxLength(30)]]
            })

            this.frmPrestamo = this.fb.group({
                id_asociado: ['', [Validators.required]],
                valor_prestamo: ['', [Validators.required, Validators.min(1)]],
                interes: ['', [Validators.required]],
                fecha_inicio: ['', [Validators.required]],
                cuotas: ['', [Validators.required]],
                descripcion: ['']
            })
            await this.consultarListadoPrestamos();
            console.log('this.lstPrestamos', this.lstPrestamos)
        } catch (error) {
            console.log(error)
            this.serviceMensaje.enviarMensaje('Error', 'Ha ocurrido un error al obtener los datos', 'e');
        }
    }

    agregarPrestamo() {
        this.mostrarNuevoPrestamo.set(true);
        this.objPrePrestamo.set({
            interes: 0,
            valorCapital: 0,
            totalPagar: 0
        });

        this.frmPrestamo.reset();
        this.submitted.set(false);        
    }

    verDatosPrestamo(prestamo: any) {
        this.mostrarDatosPrestamo.set(true);
    
        // this.prestamoSelect = prestamo;
    
        this.frmPrestamo.get('valor_prestamo')?.setValue(prestamo.valor_prestamo);
        this.frmPrestamo.get('interes')?.setValue(prestamo.interes);
        this.frmPrestamo.get('fecha_inicio')?.setValue(prestamo.fecha_inicio.substring(0, 10));
        this.frmPrestamo.get('cuotas')?.setValue(prestamo.cuotas.substring(0, 10));
        this.frmPrestamo.get('descripcion')?.setValue(prestamo.descripcion);
    
    }

    async consultarListadoPrestamos() {
        try {
            let prestamos = await firstValueFrom(this.serviceListaPrestamo.getListadoPrestamos());
            this.lstPrestamos.set(prestamos);
        } catch (error) {
            console.log(error)
            this.serviceMensaje.enviarMensaje('Ups', 'Ha ocurrido un error al obtener los datos', 'e');
        }
    }

    abonarCuota(prestamo: any) {
        // this.prestamoSelect = prestamo;
        // console.log('this.prestamoSelect -> ', this.prestamoSelect);

        // this.frmAbono.reset();
        // this.submitted = false;
        // this.mostrarAbonarCuota = true;
    }

        async eliminarPrestamo(prestamo: any) {
        try {
            let mensaje = await this.serviceMensaje.mensajeConfirmacion('¿Esta seguro que desea eliminar el préstamo de ' + prestamo.AsociPersona.GenerPersona.primer_nombre + ' ' + prestamo.AsociPersona.GenerPersona.primer_apellido);

            await firstValueFrom(this.serviceListaPrestamo.inactivarPrestamo(prestamo));
            await this.consultarListadoPrestamos();
        } catch (error: any) {
            if (error.cancelado) return;
            this.serviceMensaje.enviarMensaje('Ups', 'Ha ocurrido un error al eliminar los datos', 'e');
            console.log(error);
        }
    }
}


interface PrePrestamo {
    interes: number;
    valorCapital: number;
    totalPagar: number;
}