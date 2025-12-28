export interface ApiBaseResponse<TData, TMeta, TError> {
    success: boolean;
    message: string;
    data: TData;
    meta?: TMeta;
    errors?: TError;
}