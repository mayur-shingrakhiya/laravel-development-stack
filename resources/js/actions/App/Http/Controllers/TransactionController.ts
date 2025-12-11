import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\TransactionController::transaction
* @see app/Http/Controllers/TransactionController.php:14
* @route '/transaction'
*/
export const transaction = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: transaction.url(options),
    method: 'get',
})

transaction.definition = {
    methods: ["get","head"],
    url: '/transaction',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\TransactionController::transaction
* @see app/Http/Controllers/TransactionController.php:14
* @route '/transaction'
*/
transaction.url = (options?: RouteQueryOptions) => {
    return transaction.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\TransactionController::transaction
* @see app/Http/Controllers/TransactionController.php:14
* @route '/transaction'
*/
transaction.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: transaction.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TransactionController::transaction
* @see app/Http/Controllers/TransactionController.php:14
* @route '/transaction'
*/
transaction.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: transaction.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\TransactionController::transaction
* @see app/Http/Controllers/TransactionController.php:14
* @route '/transaction'
*/
const transactionForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: transaction.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TransactionController::transaction
* @see app/Http/Controllers/TransactionController.php:14
* @route '/transaction'
*/
transactionForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: transaction.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TransactionController::transaction
* @see app/Http/Controllers/TransactionController.php:14
* @route '/transaction'
*/
transactionForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: transaction.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

transaction.form = transactionForm

const TransactionController = { transaction }

export default TransactionController